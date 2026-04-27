import type { DecisionAnalysis, Holding, KPIs, Statement, Transaction, TxType } from '@/types';

type DemoTxType = 'Achat' | 'Vente' | 'Virement entrant' | 'Virement sortant' | 'Intérêts' | 'Dividende';

type DemoTransaction = {
  date: string;
  type: DemoTxType;
  description: string;
  isin: string | null;
  montant: number;
  solde: number;
};

type DemoPosition = {
  isin: string;
  name: string;
  ticker: string;
  quantity: number;
  currentPrice: number;
  totalValue: number;
  allocation: number;
  pnl: number;
  pnlPercent: number;
  color: string;
};

type DemoMonthlyFlux = {
  month: string;
  inflow: number;
  outflow: number;
};

type DemoDecisionData = {
  bonnesDecisions: Array<{ isin?: string; label: string; gain?: number; detail?: string }>;
  pointsAAmeliorer: Array<{ isin?: string; label: string; loss?: number; detail?: string }>;
  alertes: Array<{ label: string }>;
  ameliorations: string[];
};

type DemoData = {
  meta: {
    dateRange: { start: string; end: string };
    broker: string;
    currency: string;
    isDemo: boolean;
  };
  kpis: {
    pnlNet: { value: number; percent: number; isPositive: boolean };
    pnlTrading: { value: number; isPositive: boolean; totalAchats: number };
    interetsGagnes: { value: number; dividendes: number };
    scoreRisque: { value: number; label: 'Low' | 'Medium' | 'High' | 'Very High' };
    virementsEntrants: number;
    virementsSortants: number;
    volumeAchat: number;
    volumeVente: number;
  };
  balanceHistory: Array<{ date: string; balance: number }>;
  positions: DemoPosition[];
  monthlyFlux: DemoMonthlyFlux[];
  riskScore: {
    global: number;
    label: 'Low' | 'Medium' | 'High' | 'Very High';
    concentration: number;
    volatility: number;
    diversification: number;
    levier: number;
    tips: {
      concentration: string;
      volatility: string;
      diversification: string;
      levier: string;
    };
  };
  decisionAnalysis: DemoDecisionData;
  transactions: DemoTransaction[];
  portfolioHealth: {
    pnl: number;
    diversification: number;
    interets: number;
    activite: number;
    risqueInv: number;
  };
  allocation: Array<{ name: string; value: number; color: string }>;
};

const POSITIONS: DemoPosition[] = [
  {
    isin: 'IE00B4L5Y983',
    name: 'iShares Core MSCI World UCITS ETF',
    ticker: 'IWDA',
    quantity: 42.5,
    currentPrice: 108.24,
    totalValue: 4600.2,
    allocation: 32.1,
    pnl: 820.4,
    pnlPercent: 21.7,
    color: '#22c55e',
  },
  {
    isin: 'US0378331005',
    name: 'APPLE INC.',
    ticker: 'AAPL',
    quantity: 15,
    currentPrice: 189.5,
    totalValue: 2842.5,
    allocation: 19.8,
    pnl: 542.3,
    pnlPercent: 23.6,
    color: '#3b82f6',
  },
  {
    isin: 'US88160R1014',
    name: 'TESLA INC.',
    ticker: 'TSLA',
    quantity: 8,
    currentPrice: 242.8,
    totalValue: 1942.4,
    allocation: 13.5,
    pnl: -187.6,
    pnlPercent: -8.8,
    color: '#ef4444',
  },
  {
    isin: 'IE00B3XXRP09',
    name: 'Vanguard S&P 500 UCITS ETF',
    ticker: 'VUSA',
    quantity: 30,
    currentPrice: 98.7,
    totalValue: 2961,
    allocation: 20.6,
    pnl: 610,
    pnlPercent: 25.9,
    color: '#f59e0b',
  },
  {
    isin: 'US5949181045',
    name: 'MICROSOFT CORP.',
    ticker: 'MSFT',
    quantity: 5,
    currentPrice: 412.3,
    totalValue: 2061.5,
    allocation: 14.4,
    pnl: 341.5,
    pnlPercent: 19.8,
    color: '#8b5cf6',
  },
];

const BALANCE_HISTORY = [
  { date: '2024-01-15', balance: 1200.0 },
  { date: '2024-01-22', balance: 1350.0 },
  { date: '2024-02-01', balance: 1180.0 },
  { date: '2024-02-14', balance: 1520.0 },
  { date: '2024-03-01', balance: 1890.0 },
  { date: '2024-03-15', balance: 2100.0 },
  { date: '2024-04-01', balance: 1750.0 },
  { date: '2024-04-20', balance: 2400.0 },
  { date: '2024-05-10', balance: 2850.0 },
  { date: '2024-06-01', balance: 3200.0 },
  { date: '2024-06-20', balance: 2950.0 },
  { date: '2024-07-05', balance: 3500.0 },
  { date: '2024-07-25', balance: 4100.0 },
  { date: '2024-08-10', balance: 3800.0 },
  { date: '2024-09-01', balance: 4400.0 },
  { date: '2024-09-20', balance: 5100.0 },
  { date: '2024-10-05', balance: 5800.0 },
  { date: '2024-10-22', balance: 6200.0 },
  { date: '2024-11-01', balance: 7400.0 },
  { date: '2024-11-15', balance: 6900.0 },
  { date: '2024-12-01', balance: 7200.0 },
  { date: '2024-12-20', balance: 7800.0 },
  { date: '2025-01-10', balance: 8100.0 },
  { date: '2025-02-01', balance: 7600.0 },
  { date: '2025-03-01', balance: 8400.0 },
  { date: '2025-03-20', balance: 9100.0 },
  { date: '2025-04-01', balance: 9800.0 },
  { date: '2025-04-11', balance: 10271.38 },
];

const MONTHLY_FLUX = [
  { month: 'janv. 24', inflow: 1200, outflow: 0 },
  { month: 'févr. 24', inflow: 800, outflow: 0 },
  { month: 'mars 24', inflow: 1500, outflow: 200 },
  { month: 'avr. 24', inflow: 600, outflow: 0 },
  { month: 'mai 24', inflow: 900, outflow: 0 },
  { month: 'juin 24', inflow: 1100, outflow: 150 },
  { month: 'juil. 24', inflow: 700, outflow: 0 },
  { month: 'août 24', inflow: 500, outflow: 0 },
  { month: 'sept. 24', inflow: 2000, outflow: 0 },
  { month: 'oct. 24', inflow: 3500, outflow: 400 },
  { month: 'nov. 24', inflow: 3200, outflow: 0 },
  { month: 'déc. 24', inflow: 800, outflow: 300 },
  { month: 'janv. 25', inflow: 600, outflow: 0 },
  { month: 'févr. 25', inflow: 400, outflow: 500 },
  { month: 'mars 25', inflow: 1200, outflow: 450 },
  { month: 'avr. 25', inflow: 300, outflow: 100 },
];

const PORTFOLIO_HEALTH = {
  pnl: 72,
  diversification: 58,
  interets: 45,
  activite: 62,
  risqueInv: 55,
};

const RISK_SCORE = {
  global: 42,
  label: 'Medium' as const,
  concentration: 45,
  volatility: 38,
  diversification: 52,
  levier: 0,
  tips: {
    concentration: 'Diversifiez dans au moins 5 actifs non corrélés pour réduire ce risque.',
    volatility: 'Limitez les trades à court terme et adoptez une stratégie DCA.',
    diversification: 'Ajoutez des ETF obligataires, or, et géographies différentes.',
    levier: 'Aucun levier détecté — bon point.',
  },
};

const DECISION_ANALYSIS = {
  bonnesDecisions: [
    { isin: 'IE00B3XXRP09', label: 'Profitable exit — VUSA', gain: 234.8, detail: 'Realized gain on a well-timed exit' },
    { isin: 'US0378331005', label: 'Profitable exit — AAPL', gain: 142.3, detail: 'Partial sale captured upside' },
    { isin: 'IE00B4L5Y983', label: 'Profitable exit — IWDA', gain: 89.5, detail: 'Long-term core ETF stayed in trend' },
    { label: 'Earning interest on cash', detail: '8 interest payments received' },
  ],
  pointsAAmeliorer: [
    { label: 'Loss on TESLA INC.', loss: -187.6, detail: 'Sold at loss after a short holding period' },
    { label: 'High concentration in IWDA', detail: '32% of portfolio in one asset' },
  ],
  alertes: [{ label: 'Short-term trade on TSLA (3 days) — may attract short-term tax' }],
  ameliorations: [
    'Consider setting a regular investment plan (DCA) to reduce timing risk',
    'Add bond ETFs to reduce overall volatility',
    'Review position sizing — IWDA overweight',
  ],
} satisfies DemoDecisionData;

const MONTHS = [
  '2024-01',
  '2024-02',
  '2024-03',
  '2024-04',
  '2024-05',
  '2024-06',
  '2024-07',
  '2024-08',
  '2024-09',
  '2024-10',
  '2024-11',
  '2024-12',
  '2025-01',
];

const EXTRA_EVENTS = [
  { date: '2024-03-12', type: 'Virement entrant' as const, description: 'Monthly top-up', isin: null, montant: 450 },
  { date: '2024-04-26', type: 'Vente' as const, description: 'APPLE INC.', isin: 'US0378331005', montant: 320 },
  { date: '2024-05-18', type: 'Dividende' as const, description: 'Vanguard S&P 500 UCITS ETF Dividend', isin: 'IE00B3XXRP09', montant: 24.1 },
  { date: '2024-06-12', type: 'Virement entrant' as const, description: 'Monthly top-up', isin: null, montant: 520 },
  { date: '2024-07-27', type: 'Virement sortant' as const, description: 'Transfer to savings pocket', isin: null, montant: -180 },
  { date: '2024-08-14', type: 'Achat' as const, description: 'iShares Core MSCI World UCITS ETF', isin: 'IE00B4L5Y983', montant: -310 },
  { date: '2024-09-11', type: 'Vente' as const, description: 'MICROSOFT CORP.', isin: 'US5949181045', montant: 410 },
  { date: '2024-10-24', type: 'Intérêts' as const, description: 'Interest payment | 4,60 € [SOLDE:6200,00€]', isin: null, montant: 4.6 },
  { date: '2024-11-19', type: 'Virement entrant' as const, description: 'Monthly top-up', isin: null, montant: 620 },
  { date: '2025-01-14', type: 'Dividende' as const, description: 'APPLE INC. Dividend', isin: 'US0378331005', montant: 18.4 },
] satisfies Array<Pick<DemoTransaction, 'date' | 'type' | 'description' | 'isin' | 'montant'>>;

const ASSETS = [
  { name: 'iShares Core MSCI World UCITS ETF', isin: 'IE00B4L5Y983' },
  { name: 'APPLE INC.', isin: 'US0378331005' },
  { name: 'TESLA INC.', isin: 'US88160R1014' },
  { name: 'Vanguard S&P 500 UCITS ETF', isin: 'IE00B3XXRP09' },
  { name: 'MICROSOFT CORP.', isin: 'US5949181045' },
] as const;

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

function buildDate(month: string, day: number): string {
  return `${month}-${String(day).padStart(2, '0')}`;
}

function makeTx(
  date: string,
  type: DemoTxType,
  description: string,
  isin: string | null,
  montant: number,
  solde: number,
): DemoTransaction {
  return { date, type, description, isin, montant: round2(montant), solde: round2(solde) };
}

function buildTransactions(): DemoTransaction[] {
  const rows: DemoTransaction[] = [];
  let balance = 1200;

  MONTHS.forEach((month, index) => {
    const primary = ASSETS[index % ASSETS.length];
    const secondary = ASSETS[(index + 1) % ASSETS.length];
    const tertiary = ASSETS[(index + 2) % ASSETS.length];

    const monthlyEntries: Array<Pick<DemoTransaction, 'date' | 'type' | 'description' | 'isin' | 'montant'>> = [
      {
        date: buildDate(month, 5),
        type: 'Virement entrant',
        description: 'Incoming transfer',
        isin: null,
        montant: 820 + index * 45,
      },
      {
        date: buildDate(month, 10),
        type: 'Achat',
        description: primary.name,
        isin: primary.isin,
        montant: -(420 + index * 28),
      },
      {
        date: buildDate(month, 16),
        type: index % 3 === 0 ? 'Dividende' : 'Intérêts',
        description: index % 3 === 0 ? `${secondary.name} Dividend` : 'Interest payment',
        isin: index % 3 === 0 ? secondary.isin : null,
        montant: index % 3 === 0 ? 12 + index * 1.1 : 3.2 + index * 0.15,
      },
      {
        date: buildDate(month, 23),
        type: 'Vente',
        description: tertiary.name,
        isin: tertiary.isin,
        montant: 260 + index * 75,
      },
    ];

    if (index % 4 === 1) {
      monthlyEntries.push({
        date: buildDate(month, 27),
        type: 'Virement sortant',
        description: 'Monthly cash transfer out',
        isin: null,
        montant: -(90 + index * 12),
      });
    }

    if (index % 5 === 2) {
      monthlyEntries.push({
        date: buildDate(month, 12),
        type: 'Virement entrant',
        description: 'Bonus transfer',
        isin: null,
        montant: 180 + index * 20,
      });
    }

    monthlyEntries.sort((a, b) => a.date.localeCompare(b.date));

    monthlyEntries.forEach((entry) => {
      balance = round2(balance + entry.montant);
      rows.push(makeTx(entry.date, entry.type, entry.description, entry.isin, entry.montant, balance));
    });
  });

  EXTRA_EVENTS.forEach((entry) => {
    balance = round2(balance + entry.montant);
    rows.push(makeTx(entry.date, entry.type, entry.description, entry.isin, entry.montant, balance));
  });

  const adjustmentAmount = round2(11500.28 - balance);
  balance = round2(balance + adjustmentAmount);
  rows.push(
    makeTx(
      '2025-01-29',
      adjustmentAmount >= 0 ? 'Virement entrant' : 'Virement sortant',
      'Portfolio normalization',
      null,
      adjustmentAmount,
      balance,
    ),
  );

  const tail = [
    makeTx('2025-01-30', 'Achat', 'iShares Core MSCI World UCITS ETF', 'IE00B4L5Y983', -3780.0, 0),
    makeTx('2025-02-14', 'Vente', 'Vanguard S&P 500 UCITS ETF', 'IE00B3XXRP09', 2340.8, 0),
    makeTx('2025-02-20', 'Dividende', 'APPLE INC. Dividend', 'US0378331005', 18.4, 0),
    makeTx('2025-03-10', 'Achat', 'MICROSOFT CORP.', 'US5949181045', -2061.5, 0),
    makeTx('2025-03-15', 'Vente', 'TESLA INC.', 'US88160R1014', 1750.2, 0),
    makeTx('2025-03-20', 'Virement entrant', 'Incoming transfer', null, 1000.0, 0),
    makeTx('2025-03-28', 'Virement sortant', 'Outgoing transfer to Bourse Direct', null, -500.0, 0),
    makeTx('2025-04-01', 'Intérêts', 'Interest payment | 3,20 € [SOLDE:10271,38€]', null, 3.2, 0),
  ];

  let tailBalance = balance;
  tail.forEach((entry, index) => {
    tailBalance = round2(tailBalance + entry.montant);
    tail[index] = { ...entry, solde: tailBalance };
  });

  rows.push(...tail);
  return rows;
}

function toAppType(type: DemoTxType): TxType {
  switch (type) {
    case 'Achat':
      return 'buy';
    case 'Vente':
      return 'sell';
    case 'Virement entrant':
      return 'transfer_in';
    case 'Virement sortant':
      return 'transfer_out';
    case 'Intérêts':
      return 'interest';
    case 'Dividende':
      return 'dividend';
  }
}

function buildStatements(transactions: DemoTransaction[]): Statement[] {
  const periods = [
    { id: 'demo-q1-2024', start: '2024-01-15', end: '2024-03-31' },
    { id: 'demo-q2-2024', start: '2024-04-01', end: '2024-06-30' },
    { id: 'demo-q3-2024', start: '2024-07-01', end: '2024-09-30' },
    { id: 'demo-q4-2024', start: '2024-10-01', end: '2024-12-31' },
    { id: 'demo-q1-2025', start: '2025-01-01', end: '2025-04-11' },
  ];

  let previousClosing = 1200;

  return periods.map((period) => {
    const slice = transactions.filter((tx) => tx.date >= period.start && tx.date <= period.end);
    const closing = slice[slice.length - 1]?.solde ?? previousClosing;
    const totalIn = round2(slice.filter((tx) => tx.montant > 0).reduce((sum, tx) => sum + tx.montant, 0));
    const totalOut = round2(Math.abs(slice.filter((tx) => tx.montant < 0).reduce((sum, tx) => sum + tx.montant, 0)));
    const statement: Statement = {
      id: period.id,
      filename: `TradeRepublic_${period.start.slice(0, 4)}_${period.id.slice(-2).toUpperCase()}.pdf`,
      period_start: period.start,
      period_end: period.end,
      opening_balance: round2(previousClosing),
      closing_balance: round2(closing),
      total_in: totalIn,
      total_out: totalOut,
      created_at: `${period.end}T18:00:00.000Z`,
    };
    previousClosing = closing;
    return statement;
  });
}

function buildAppHoldings(): Holding[] {
  return POSITIONS.map((position) => {
    const invested = round2(position.totalValue - position.pnl);
    return {
      id: position.isin,
      isin: position.isin,
      asset_name: position.name,
      quantity: position.quantity,
      avg_cost: round2(invested / position.quantity),
      total_invested: invested,
    };
  });
}

function buildAppKpis(): KPIs {
  const totalInvested = 12450;
  const totalInterestEarned = 84.2;
  const totalDividendsEarned = 312.5;
  const totalBuyAmount = 12450;
  const totalSellAmount = 8750.8;

  return {
    totalInvested,
    totalReturned: round2(totalInvested + 4271.38),
    netPnL: 4271.38,
    pnlPercent: 31.24,
    totalInterestEarned,
    totalDividendsEarned,
    netTransferredIn: 18500,
    netTransferredOut: 2300,
    totalBuyAmount,
    totalSellAmount,
    tradingPnL: 3890.12,
    balanceTrend: BALANCE_HISTORY,
    cashFlowByMonth: MONTHLY_FLUX.map((row) => ({ month: row.month, in: row.inflow, out: row.outflow })),
    assetAllocation: POSITIONS.map((position) => ({
      isin: position.isin,
      name: position.name,
      invested: round2((totalInvested * position.allocation) / 100),
      percent: position.allocation,
    })),
    riskScore: {
      overall: RISK_SCORE.global,
      label: RISK_SCORE.label,
      concentration: RISK_SCORE.concentration,
      volatility: RISK_SCORE.volatility,
      leverage: RISK_SCORE.levier,
      diversification: RISK_SCORE.diversification,
      breakdown: [
        RISK_SCORE.tips.concentration,
        RISK_SCORE.tips.volatility,
        RISK_SCORE.tips.diversification,
        RISK_SCORE.tips.levier,
      ],
    },
    decisions: {
      good: DECISION_ANALYSIS.bonnesDecisions.map((item) => ({
        label: item.label,
        detail: item.detail ?? (item.gain != null ? `Gain réalisé: ${item.gain.toFixed(2)} €` : ''),
        impact: 'positive',
        amount: item.gain,
      })),
      bad: DECISION_ANALYSIS.pointsAAmeliorer.map((item) => ({
        label: item.label,
        detail: item.detail ?? (item.loss != null ? `Perte constatée: ${item.loss.toFixed(2)} €` : ''),
        impact: 'negative',
        amount: item.loss,
      })),
      improvements: DECISION_ANALYSIS.ameliorations,
      warnings: DECISION_ANALYSIS.alertes.map((item) => item.label),
    } satisfies DecisionAnalysis,
  };
}

function buildAppTransactions(transactions: DemoTransaction[]): Transaction[] {
  return transactions.map((tx, index) => ({
    id: `demo-tx-${index + 1}`,
    statement_id:
      tx.date >= '2025-01-01'
        ? 'demo-q1-2025'
        : tx.date >= '2024-10-01'
          ? 'demo-q4-2024'
          : tx.date >= '2024-07-01'
            ? 'demo-q3-2024'
            : tx.date >= '2024-04-01'
              ? 'demo-q2-2024'
              : 'demo-q1-2024',
    date: tx.date,
    type: toAppType(tx.type),
    description: tx.description,
    isin: tx.isin ?? undefined,
    asset_name: tx.description,
    amount: tx.montant,
    balance_after: tx.solde,
  }));
}

const rawTransactions = buildTransactions();

export const DEMO_DATA: DemoData = {
  meta: {
    dateRange: { start: '2024-01-15', end: '2025-04-11' },
    broker: 'Trade Republic',
    currency: 'EUR',
    isDemo: true,
  },
  kpis: {
    pnlNet: { value: 4271.38, percent: 31.24, isPositive: true },
    pnlTrading: { value: 3890.12, isPositive: true, totalAchats: 12450.0 },
    interetsGagnes: { value: 84.2, dividendes: 312.5 },
    scoreRisque: { value: 42, label: 'Medium' },
    virementsEntrants: 18500.0,
    virementsSortants: 2300.0,
    volumeAchat: 12450.0,
    volumeVente: 8750.8,
  },
  balanceHistory: BALANCE_HISTORY,
  positions: POSITIONS,
  monthlyFlux: MONTHLY_FLUX,
  riskScore: RISK_SCORE,
  decisionAnalysis: DECISION_ANALYSIS,
  transactions: rawTransactions.slice().reverse(),
  portfolioHealth: PORTFOLIO_HEALTH,
  allocation: POSITIONS.map((position) => ({ name: position.name, value: position.allocation, color: position.color })),
};

export const DEMO_APP = {
  statements: buildStatements(rawTransactions),
  holdings: buildAppHoldings(),
  transactions: buildAppTransactions(rawTransactions).reverse(),
  kpis: buildAppKpis(),
};
