import type { KPIs, Statement, Transaction, Holding, ChatMessage } from '@/types';

const BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api';

async function req<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(err.message ?? 'API error');
  }
  return res.json();
}

// ── PDF ───────────────────────────────────────────────────────────────────────
export async function uploadStatement(
  file: File,
  userId: string,
): Promise<{ statementId: string; period: string; transactionsImported: number; closingBalance: number }> {
  const form = new FormData();
  form.append('file', file);
  form.append('userId', userId);
  const res = await fetch(`${BASE}/pdf/upload`, { method: 'POST', body: form });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(err.message ?? 'Upload failed');
  }
  return res.json();
}

// ── Statements ────────────────────────────────────────────────────────────────
export function getStatements(userId: string): Promise<Statement[]> {
  return req<Statement[]>(`/transactions/statements?userId=${userId}`);
}

export function deleteStatement(userId: string, statementId: string): Promise<{ success: boolean; message: string }> {
  return req<{ success: boolean; message: string }>(`/transactions/statements/${statementId}?userId=${userId}`, { method: 'DELETE' });
}

export function deleteAllStatements(userId: string): Promise<{ success: boolean; message: string }> {
  return req<{ success: boolean; message: string }>(`/transactions/statements?userId=${userId}`, { method: 'DELETE' });
}

// ── Transactions ──────────────────────────────────────────────────────────────
export function getTransactions(
  userId: string,
  params?: {
    statementId?: string;
    type?: string;
    from?: string;
    to?: string;
    limit?: number;
    offset?: number;
  },
): Promise<{ data: Transaction[]; total: number }> {
  const q = new URLSearchParams({ userId });
  if (params?.statementId) q.set('statementId', params.statementId);
  if (params?.type) q.set('type', params.type);
  if (params?.from) q.set('from', params.from);
  if (params?.to) q.set('to', params.to);
  if (params?.limit) q.set('limit', String(params.limit));
  if (params?.offset) q.set('offset', String(params.offset));
  return req(`/transactions?${q}`);
}

// ── Holdings ──────────────────────────────────────────────────────────────────
export function getHoldings(userId: string): Promise<Holding[]> {
  return req<Holding[]>(`/transactions/holdings?userId=${userId}`);
}

// ── Analytics ─────────────────────────────────────────────────────────────────
export function getKPIs(
  userId: string,
  statementIds?: string[],
): Promise<KPIs> {
  const q = new URLSearchParams({ userId });
  if (statementIds?.length) q.set('statementIds', statementIds.join(','));
  return req<KPIs>(`/analytics/kpis?${q}`);
}

// ── AI Chat ───────────────────────────────────────────────────────────────────
export async function sendChatMessage(
  userId: string,
  message: string,
): Promise<string> {
  const res = await req<{ reply: string }>('/ai/chat', {
    method: 'POST',
    body: JSON.stringify({ userId, message }),
  });
  return res.reply;
}

export function clearChatHistory(userId: string): Promise<{ cleared: boolean }> {
  return req(`/ai/history?userId=${userId}`, { method: 'DELETE' });
}
