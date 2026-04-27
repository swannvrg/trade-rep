import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatEur(n: number, decimals = 2): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(n);
}

export function formatPct(n: number): string {
  const sign = n >= 0 ? '+' : '';
  return `${sign}${n.toFixed(2)}%`;
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(iso));
}

export function formatMonth(ym: string): string {
  if (!ym || !ym.includes('-')) return '';
  const [year, month] = ym.split('-');
  const y = Number(year);
  const m = Number(month);
  if (isNaN(y) || isNaN(m) || m < 1 || m > 12) return ym;
  return new Intl.DateTimeFormat('fr-FR', {
    month: 'short',
    year: '2-digit',
  }).format(new Date(y, m - 1));
}

export function riskColor(score: number): string {
  if (score >= 75) return 'text-red-400';
  if (score >= 50) return 'text-orange-400';
  if (score >= 25) return 'text-yellow-400';
  return 'text-green-400';
}

export function riskBg(score: number): string {
  if (score >= 75) return 'bg-red-500/10 border-red-500/30';
  if (score >= 50) return 'bg-orange-500/10 border-orange-500/30';
  if (score >= 25) return 'bg-yellow-500/10 border-yellow-500/30';
  return 'bg-green-500/10 border-green-500/30';
}

export const TX_TYPE_LABELS: Record<string, string> = {
  buy: 'Achat',
  sell: 'Vente',
  transfer_in: 'Virement entrant',
  transfer_out: 'Virement sortant',
  interest: 'Intérêts',
  dividend: 'Dividende',
  referral: 'Parrainage',
  other: 'Autre',
};

export const TX_TYPE_COLORS: Record<string, string> = {
  buy: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  sell: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  transfer_in: 'bg-green-500/10 text-green-400 border-green-500/20',
  transfer_out: 'bg-red-500/10 text-red-400 border-red-500/20',
  interest: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  dividend: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
  referral: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
  other: 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20',
};

export const CHART_COLORS = [
  '#22c55e', '#3b82f6', '#f59e0b', '#8b5cf6',
  '#ec4899', '#14b8a6', '#f97316', '#6366f1',
];
