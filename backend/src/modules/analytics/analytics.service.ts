import { Injectable, Inject } from '@nestjs/common';
import { SupabaseClient } from '@supabase/supabase-js';
import { SUPABASE_CLIENT } from '../supabase/supabase.module';

export interface PortfolioKPIs {
  totalInvested: number;
  totalReturned: number;
  netPnL: number;
  pnlPercent: number;
  totalInterestEarned: number;
  totalDividendsEarned: number;
  netTransferredIn: number;
  netTransferredOut: number;
  totalBuyAmount: number;
  totalSellAmount: number;
  tradingPnL: number;
  balanceTrend: { date: string; balance: number }[];
  cashFlowByMonth: { month: string; in: number; out: number }[];
  assetAllocation: { name: string; isin: string; invested: number; percent: number }[];
  riskScore: RiskScore;
  decisions: DecisionAnalysis;
}

export interface RiskScore {
  overall: number;          // 0-100
  label: 'Low' | 'Medium' | 'High' | 'Very High';
  concentration: number;    // 0-100 — how concentrated in 1 asset
  volatility: number;       // 0-100 — proxy from trading frequency
  leverage: number;         // 0-100 — always 0 for TR (no leverage)
  diversification: number;  // 0-100
  breakdown: string[];
}

export interface DecisionAnalysis {
  good: DecisionItem[];
  bad: DecisionItem[];
  improvements: string[];
  warnings: string[];
}

export interface DecisionItem {
  label: string;
  detail: string;
  impact: 'positive' | 'negative';
  amount?: number;
}

@Injectable()
export class AnalyticsService {
  constructor(
    @Inject(SUPABASE_CLIENT) private readonly supabase: SupabaseClient,
  ) {}

  async getKPIs(userId: string, statementIds?: string[]): Promise<PortfolioKPIs> {
    let query = this.supabase
      .from('transactions')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: true });

    if (statementIds?.length) {
      query = query.in('statement_id', statementIds);
    }

    const { data: txs, error } = await query;
    if (error) throw error;

    return this.computeKPIs(txs ?? []);
  }

  private computeKPIs(txs: any[]): PortfolioKPIs {
    let totalInterestEarned = 0;
    let totalDividendsEarned = 0;
    let netTransferredIn = 0;
    let netTransferredOut = 0;
    let totalBuyAmount = 0;
    let totalSellAmount = 0;

    const holdingsByCost: Record<string, { invested: number; name: string }> = {};

    for (const tx of txs) {
      const amt = Math.abs(tx.amount);
      switch (tx.type) {
        case 'interest':
          totalInterestEarned += amt;
          break;
        case 'dividend':
          totalDividendsEarned += amt;
          break;
        case 'transfer_in':
          netTransferredIn += amt;
          break;
        case 'transfer_out':
          netTransferredOut += amt;
          break;
        case 'buy':
          totalBuyAmount += amt;
          if (tx.isin) {
            holdingsByCost[tx.isin] = {
              invested: (holdingsByCost[tx.isin]?.invested ?? 0) + amt,
              name: tx.asset_name ?? tx.isin,
            };
          }
          break;
        case 'sell':
          totalSellAmount += amt;
          if (tx.isin && holdingsByCost[tx.isin]) {
            holdingsByCost[tx.isin].invested = Math.max(
              0,
              holdingsByCost[tx.isin].invested - amt,
            );
          }
          break;
      }
    }

    const tradingPnL = totalSellAmount - totalBuyAmount;
    const totalInvested = netTransferredIn;
    const totalReturned =
      netTransferredOut +
      (txs[txs.length - 1]?.balance_after ?? 0);
    const netPnL =
      tradingPnL + totalInterestEarned + totalDividendsEarned;
    const pnlPercent =
      totalBuyAmount > 0 ? (netPnL / totalBuyAmount) * 100 : 0;

    // Balance trend (daily snapshots from balance_after)
    const balanceTrend = txs
      .filter((t) => t.balance_after != null)
      .map((t) => ({ date: t.date, balance: t.balance_after }));

    // Cash flow by month
    const monthMap: Record<string, { in: number; out: number }> = {};
    for (const tx of txs) {
      const month = tx.date.slice(0, 7);
      if (!monthMap[month]) monthMap[month] = { in: 0, out: 0 };
      if (tx.amount > 0) monthMap[month].in += tx.amount;
      else monthMap[month].out += Math.abs(tx.amount);
    }
    const cashFlowByMonth = Object.entries(monthMap)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, v]) => ({ month, ...v }));

    // Asset allocation
    const totalAllocated = Object.values(holdingsByCost).reduce(
      (s, v) => s + v.invested,
      0,
    );
    const assetAllocation = Object.entries(holdingsByCost)
      .filter(([, v]) => v.invested > 0)
      .map(([isin, v]) => ({
        isin,
        name: v.name,
        invested: v.invested,
        percent: totalAllocated > 0 ? (v.invested / totalAllocated) * 100 : 0,
      }))
      .sort((a, b) => b.invested - a.invested);

    const riskScore = this.computeRisk(assetAllocation, txs);
    const decisions = this.analyseDecisions(txs, tradingPnL, assetAllocation);

    return {
      totalInvested,
      totalReturned,
      netPnL,
      pnlPercent,
      totalInterestEarned,
      totalDividendsEarned,
      netTransferredIn,
      netTransferredOut,
      totalBuyAmount,
      totalSellAmount,
      tradingPnL,
      balanceTrend,
      cashFlowByMonth,
      assetAllocation,
      riskScore,
      decisions,
    };
  }

  private computeRisk(
    allocation: { isin: string; invested: number; percent: number }[],
    txs: any[],
  ): RiskScore {
    const breakdown: string[] = [];

    // Concentration risk
    const topPercent = allocation[0]?.percent ?? 0;
    const concentration = Math.min(100, topPercent);

    // Diversification
    const assetCount = allocation.length;
    const diversification =
      assetCount >= 10 ? 10 :
      assetCount >= 5 ? 40 :
      assetCount >= 3 ? 60 :
      assetCount >= 2 ? 80 : 100; // score = "risk from low diversification"

    // Volatility proxy: number of trades per month
    const months = new Set(txs.map((t) => t.date.slice(0, 7))).size || 1;
    const trades = txs.filter((t) => t.type === 'buy' || t.type === 'sell').length;
    const tradesPerMonth = trades / months;
    const volatility = Math.min(100, tradesPerMonth * 10);

    const overall = Math.round(
      concentration * 0.4 + diversification * 0.35 + volatility * 0.25,
    );

    const label =
      overall >= 75 ? 'Very High' :
      overall >= 50 ? 'High' :
      overall >= 25 ? 'Medium' : 'Low';

    if (topPercent > 60)
      breakdown.push(`Top asset represents ${topPercent.toFixed(0)}% of portfolio — highly concentrated`);
    if (assetCount < 3)
      breakdown.push(`Only ${assetCount} asset(s) held — low diversification`);
    if (tradesPerMonth > 5)
      breakdown.push(`${tradesPerMonth.toFixed(1)} trades/month — high activity`);

    return { overall, label, concentration, volatility, leverage: 0, diversification, breakdown };
  }

  private analyseDecisions(
    txs: any[],
    tradingPnL: number,
    allocation: { isin: string; name: string; invested: number; percent: number }[],
  ): DecisionAnalysis {
    const good: DecisionItem[] = [];
    const bad: DecisionItem[] = [];
    const improvements: string[] = [];
    const warnings: string[] = [];

    // 1. Check for sell-buy round trips (realised P&L per asset)
    const buys: Record<string, number[]> = {};
    const sells: Record<string, number[]> = {};
    for (const tx of txs) {
      if (tx.isin && tx.type === 'buy') {
        (buys[tx.isin] = buys[tx.isin] ?? []).push(Math.abs(tx.amount));
      }
      if (tx.isin && tx.type === 'sell') {
        (sells[tx.isin] = sells[tx.isin] ?? []).push(Math.abs(tx.amount));
      }
    }
    for (const isin of Object.keys(sells)) {
      const totalBuy = (buys[isin] ?? []).reduce((s, n) => s + n, 0);
      const totalSell = (sells[isin] ?? []).reduce((s, n) => s + n, 0);
      const name =
        allocation.find((a) => a.isin === isin)?.name ?? isin;
      if (totalSell > totalBuy) {
        good.push({
          label: `Profitable exit — ${name}`,
          detail: `Sold for +€${(totalSell - totalBuy).toFixed(2)} gain`,
          impact: 'positive',
          amount: totalSell - totalBuy,
        });
      } else if (totalBuy > 0 && totalSell < totalBuy) {
        bad.push({
          label: `Loss on ${name}`,
          detail: `Sold at −€${(totalBuy - totalSell).toFixed(2)} loss`,
          impact: 'negative',
          amount: -(totalBuy - totalSell),
        });
      }
    }

    // 2. Rapid buy-sell same asset within 7 days
    const allTrades = txs.filter((t) => t.isin && (t.type === 'buy' || t.type === 'sell'));
    for (let i = 0; i < allTrades.length - 1; i++) {
      const a = allTrades[i];
      const b = allTrades[i + 1];
      if (
        a.isin === b.isin &&
        a.type === 'buy' && b.type === 'sell'
      ) {
        const daysDiff =
          (new Date(b.date).getTime() - new Date(a.date).getTime()) /
          86400000;
        if (daysDiff <= 7) {
          warnings.push(
            `Short-term trade on ${a.asset_name ?? a.isin} (${daysDiff.toFixed(0)} days) — may attract short-term tax`,
          );
        }
      }
    }

    // 3. Concentration warning
    if (allocation[0]?.percent > 60) {
      warnings.push(
        `${allocation[0].name} = ${allocation[0].percent.toFixed(0)}% of portfolio — consider rebalancing`,
      );
    }

    // 4. Interest check — is cash idle?
    const interest = txs.filter((t) => t.type === 'interest');
    if (interest.length > 0) {
      good.push({
        label: 'Earning interest on cash',
        detail: `${interest.length} interest payments received`,
        impact: 'positive',
      });
    }

    // 5. Improvement suggestions
    if (allocation.length < 4) {
      improvements.push('Increase diversification — aim for 5+ uncorrelated assets');
    }
    if (tradingPnL < 0) {
      improvements.push('Net trading P&L is negative — review buy/sell timing');
    }
    improvements.push('Consider setting a regular investment plan (DCA) to reduce timing risk');

    return { good, bad, improvements, warnings };
  }
}
