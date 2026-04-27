"use client";

import { useEffect, useState } from "react";
import { getTransactions, getStatements } from "@/lib/api";
import type { Transaction, Statement } from "@/types";
import {
  formatEur,
  formatDate,
  TX_TYPE_LABELS,
  TX_TYPE_COLORS,
  cn,
} from "@/lib/utils";
import { useUser } from "@/hooks/useUser";
import { useDemo } from '@/components/DemoProvider';
import { DEMO_APP } from '@/data/demoData';

export default function TransactionsPage() {
  const { userId } = useUser();
  const { isDemoMode } = useDemo();
  const PAGE_SIZE = 25;
  const [txs, setTxs] = useState<Transaction[]>([]);
  const [total, setTotal] = useState(0);
  const [statements, setStatements] = useState<Statement[]>([]);
  const [page, setPage] = useState(0);
  const [filters, setFilters] = useState({
    statementId: "",
    type: "",
    from: "",
    to: "",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isDemoMode) {
      setStatements(DEMO_APP.statements);
      return;
    }

    if (!userId) return;
    getStatements(userId)
      .then(setStatements)
      .catch(() => {});
  }, [isDemoMode, userId]);

  useEffect(() => {
    if (isDemoMode) {
      const filtered = DEMO_APP.transactions.filter((tx) => {
        if (filters.statementId && tx.statement_id !== filters.statementId) return false;
        if (filters.type && tx.type !== filters.type) return false;
        if (filters.from && tx.date < filters.from) return false;
        if (filters.to && tx.date > filters.to) return false;
        return true;
      });
      const pageRows = filtered.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);
      setTxs(pageRows);
      setTotal(filtered.length);
      setLoading(false);
      return;
    }

    if (!userId) return;
    setLoading(true);
    getTransactions(userId, {
      ...filters,
      limit: PAGE_SIZE,
      offset: page * PAGE_SIZE,
    })
      .then(({ data, total }) => {
        setTxs(data);
        setTotal(total);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [filters, isDemoMode, page, userId]);

  const totalPages = Math.ceil(total / PAGE_SIZE);
  const exportCSV = () => {
    if (txs.length === 0) return;

    const headers = ["Date", "Type", "Description", "ISIN", "Montant", "Solde"];
    const rows = txs.map((tx) => [
      tx.date,
      TX_TYPE_LABELS[tx.type] ?? tx.type,
      `"${(tx.asset_name || tx.description || "").replace(/"/g, '""')}"`,
      tx.isin ?? "",
      tx.amount >= 0 ? `+${tx.amount.toFixed(2)}` : tx.amount.toFixed(2),
      tx.balance_after != null ? tx.balance_after.toFixed(2) : "",
    ]);

    const csv = [headers.join(";"), ...rows.map((r) => r.join(";"))].join("\n");
    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `transactions_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 space-y-5 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Transactions</h1>
          <p className="text-sm text-zinc-500 mt-0.5">
            {total} transactions au total
          </p>
        </div>
        <button
          onClick={exportCSV}
          disabled={txs.length === 0}
          className="btn-ghost flex items-center gap-2 text-sm disabled:opacity-30"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M7 1v8M4 6l3 3 3-3M2 11h10"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Exporter CSV
        </button>

      </div>

        {/* Filters */}
        <div className="card p-4 flex flex-wrap gap-3">
          <select
            value={filters.statementId}
            onChange={(e) => {
              setFilters((f) => ({ ...f, statementId: e.target.value }));
              setPage(0);
            }}
            className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-green-500"
          >
            <option value="">Tous les relevés</option>
            {statements.map((s) => (
              <option key={s.id} value={s.id}>
                {s.period_start} → {s.period_end}
              </option>
            ))}
          </select>

          <select
            value={filters.type}
            onChange={(e) => {
              setFilters((f) => ({ ...f, type: e.target.value }));
              setPage(0);
            }}
            className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-green-500"
          >
            <option value="">Tous les types</option>
            {Object.entries(TX_TYPE_LABELS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={filters.from}
            onChange={(e) => {
              setFilters((f) => ({ ...f, from: e.target.value }));
              setPage(0);
            }}
            className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-green-500"
            placeholder="Du"
          />
          <input
            type="date"
            value={filters.to}
            onChange={(e) => {
              setFilters((f) => ({ ...f, to: e.target.value }));
              setPage(0);
            }}
            className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-green-500"
            placeholder="Au"
          />

          {(filters.statementId ||
            filters.type ||
            filters.from ||
            filters.to) && (
            <button
              onClick={() => {
                setFilters({ statementId: "", type: "", from: "", to: "" });
                setPage(0);
              }}
              className="text-xs text-zinc-500 hover:text-white transition-colors"
            >
              ✕ Réinitialiser
            </button>
          )}
        </div>

        {/* Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-zinc-800">
                  {[
                    "Date",
                    "Type",
                    "Description",
                    "ISIN",
                    "Montant",
                    "Solde",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-3 text-xs font-medium text-zinc-500 uppercase tracking-wider"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-8 text-center text-zinc-500 text-sm"
                    >
                      Chargement…
                    </td>
                  </tr>
                ) : txs.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-8 text-center text-zinc-500 text-sm"
                    >
                      Aucune transaction trouvée
                    </td>
                  </tr>
                ) : (
                  txs.map((tx) => (
                    <tr
                      key={tx.id}
                      className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors"
                    >
                      <td className="px-4 py-3 text-sm text-zinc-400 font-mono">
                        {formatDate(tx.date)}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={cn(
                            "text-xs px-2 py-0.5 rounded-full border",
                            TX_TYPE_COLORS[tx.type] ?? TX_TYPE_COLORS.other,
                          )}
                        >
                          {TX_TYPE_LABELS[tx.type] ?? tx.type}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-zinc-300 max-w-xs truncate">
                        {tx.asset_name || tx.description}
                      </td>
                      <td className="px-4 py-3 text-xs text-zinc-500 font-mono">
                        {tx.isin ?? "—"}
                      </td>
                      <td
                        className={cn(
                          "px-4 py-3 text-sm font-medium font-mono",
                          tx.amount >= 0 ? "text-green-400" : "text-red-400",
                        )}
                      >
                        {tx.amount >= 0 ? "+" : ""}
                        {formatEur(tx.amount)}
                      </td>
                      <td className="px-4 py-3 text-sm text-zinc-400 font-mono">
                        {tx.balance_after != null
                          ? formatEur(tx.balance_after)
                          : "—"}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-zinc-800">
              <p className="text-xs text-zinc-500">
                Page {page + 1} sur {totalPages} · {total} total
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  disabled={page === 0}
                  className="btn-ghost text-xs px-3 py-1.5 disabled:opacity-30"
                >
                  ← Précédent
                </button>
                <button
                  onClick={() =>
                    setPage((p) => Math.min(totalPages - 1, p + 1))
                  }
                  disabled={page >= totalPages - 1}
                  className="btn-ghost text-xs px-3 py-1.5 disabled:opacity-30"
                >
                  Suivant →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    
  );
}
