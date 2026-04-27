// ── types/index.ts ────────────────────────────────────────────────────────────

export interface Statement {
  id: string;
  filename: string;
  period_start: string;
  period_end: string;
  opening_balance: number;
  closing_balance: number;
  total_in: number;
  total_out: number;
  file_url?: string;
  created_at: string;
}

export interface Transaction {
  id: string;
  statement_id: string;
  date: string;
  type: TxType;
  description: string;
  isin?: string;
  asset_name?: string;
  quantity?: number;
  amount: number;
  balance_after?: number;
}

export type TxType =
  | 'buy'
  | 'sell'
  | 'transfer_in'
  | 'transfer_out'
  | 'interest'
  | 'dividend'
  | 'referral'
  | 'other';

export interface Holding {
  id: string;
  isin: string;
  asset_name: string;
  quantity: number;
  avg_cost: number;
  total_invested: number;
}

export interface KPIs {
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
  assetAllocation: {
    isin: string;
    name: string;
    invested: number;
    percent: number;
  }[];
  riskScore: RiskScore;
  decisions: DecisionAnalysis;
}

export interface RiskScore {
  overall: number;
  label: 'Low' | 'Medium' | 'High' | 'Very High';
  concentration: number;
  volatility: number;
  leverage: number;
  diversification: number;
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

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  id?: string;
}
