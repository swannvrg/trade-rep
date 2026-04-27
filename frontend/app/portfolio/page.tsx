"use client";

import { useEffect, useState } from "react";
import { getHoldings, getStatements, getKPIs } from "@/lib/api";
import type { Holding, Statement, KPIs } from "@/types";
import { formatEur, CHART_COLORS } from "@/lib/utils";
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { useUser } from "@/hooks/useUser";
import { useDemo } from '@/components/DemoProvider';
import { DEMO_APP, DEMO_DATA } from '@/data/demoData';



export default function PortfolioPage() {
  const { userId } = useUser();
  const { isDemoMode } = useDemo();
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [statements, setStatements] = useState<Statement[]>([]);
  const [kpis, setKpis] = useState<KPIs | null>(null);
  const [compareA, setCompareA] = useState("");
  const [compareB, setCompareB] = useState("");
  const [kpisA, setKpisA] = useState<KPIs | null>(null);
  const [kpisB, setKpisB] = useState<KPIs | null>(null);

  useEffect(() => {
    if (isDemoMode) {
      setHoldings(DEMO_APP.holdings);
      setStatements(DEMO_APP.statements);
      setKpis(DEMO_APP.kpis);
      return;
    }

    if (!userId) return;
    getHoldings(userId)
      .then(setHoldings)
      .catch(() => {});
    getStatements(userId)
      .then(setStatements)
      .catch(() => {});
    getKPIs(userId)
      .then(setKpis)
      .catch(() => {});
  }, [isDemoMode, userId]);

  useEffect(() => {
    if (isDemoMode) {
      setKpisA(DEMO_APP.kpis);
      return;
    }

    if (!userId || !compareA) return;
    getKPIs(userId, [compareA])
      .then(setKpisA)
      .catch(() => {});
  }, [compareA, isDemoMode, userId]);

  useEffect(() => {
    if (isDemoMode) {
      setKpisB(DEMO_APP.kpis);
      return;
    }

    if (!userId || !compareB) return;
    getKPIs(userId, [compareB])
      .then(setKpisB)
      .catch(() => {});
  }, [compareB, isDemoMode, userId]);

  const totalHeld = holdings.reduce((s, h) => s + h.total_invested, 0);

  const radarData = isDemoMode
    ? [
        { metric: "P&L", value: DEMO_DATA.portfolioHealth.pnl },
        { metric: "Diversification", value: DEMO_DATA.portfolioHealth.diversification },
        { metric: "Intérêts", value: DEMO_DATA.portfolioHealth.interets },
        { metric: "Activité", value: DEMO_DATA.portfolioHealth.activite },
        { metric: "Risque inv.", value: DEMO_DATA.portfolioHealth.risqueInv },
      ]
    : kpis
      ? [
          {
            metric: "P&L",
            value: Math.max(0, Math.min(100, 50 + kpis.pnlPercent)),
          },
          {
            metric: "Diversification",
            value: 100 - kpis.riskScore.diversification,
          },
          {
            metric: "Intérêts",
            value: Math.min(100, kpis.totalInterestEarned * 10),
          },
          {
            metric: "Activité",
            value: Math.min(100, 100 - kpis.riskScore.volatility),
          },
          { metric: "Risque inv.", value: 100 - kpis.riskScore.overall },
        ]
      : [];

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-xl font-semibold text-white">Portefeuille</h1>
        <p className="text-sm text-zinc-500 mt-0.5">
          Positions actuelles et comparaison multi-périodes
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Holdings table */}
        <div className="card overflow-hidden">
          <div className="px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
            <p className="text-sm font-medium text-white">Positions ouvertes</p>
            <p className="text-xs text-zinc-500">
              {holdings.length} actifs · {formatEur(totalHeld)}
            </p>
          </div>
          {holdings.length === 0 ? (
            <div className="px-4 py-8 text-center text-zinc-500 text-sm">
              Aucune position ouverte détectée
            </div>
          ) : (
            <div className="divide-y divide-zinc-800/50">
              {holdings.map((h, i) => {
                const pct =
                  totalHeld > 0 ? (h.total_invested / totalHeld) * 100 : 0;
                return (
                  <div key={h.id} className="px-4 py-3 flex items-center gap-3">
                    <div
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{
                        background: CHART_COLORS[i % CHART_COLORS.length],
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white truncate">
                        {h.asset_name}
                      </p>
                      <p className="text-xs text-zinc-500 font-mono">
                        {h.isin}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-medium text-white">
                        {formatEur(h.total_invested)}
                      </p>
                      <p className="text-xs text-zinc-500">
                        {pct.toFixed(1)}% · {h.quantity.toFixed(4)} u
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Radar chart */}
        <div className="card p-4">
          <p className="text-sm font-medium text-white mb-1">
            Santé du portefeuille
          </p>
          <p className="text-xs text-zinc-500 mb-4">
            Score global sur 5 dimensions
          </p>
          {radarData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#2a2a2a" />
                <PolarAngleAxis
                  dataKey="metric"
                  tick={{ fill: "#71717a", fontSize: 12 }}
                />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 100]}
                  tick={{ fill: "#52525b", fontSize: 10 }}
                  tickCount={3}
                />
                <Radar
                  name="Portfolio"
                  dataKey="value"
                  stroke="#22c55e"
                  fill="#22c55e"
                  fillOpacity={0.15}
                  strokeWidth={2}
                />
                <Tooltip
                  contentStyle={{
                    background: "#1a1a1a",
                    border: "1px solid #2a2a2a",
                    borderRadius: 8,
                  }}
                  formatter={(v: number) => [`${v.toFixed(0)}/100`, ""]}
                />
              </RadarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[280px] flex items-center justify-center text-zinc-600 text-sm">
              Données insuffisantes
            </div>
          )}
        </div>
      </div>

      {/* Multi-period comparison */}
      <div className="card p-5 space-y-4">
        <p className="text-sm font-medium text-white">
          Comparaison multi-périodes
        </p>
        <div className="flex gap-3 flex-wrap">
          <select
            value={compareA}
            onChange={(e) => setCompareA(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-green-500"
          >
            <option value="">— Période A —</option>
            {statements.map((s) => (
              <option key={s.id} value={s.id}>
                {s.period_start} → {s.period_end}
              </option>
            ))}
          </select>
          <span className="text-zinc-600 self-center">vs</span>
          <select
            value={compareB}
            onChange={(e) => setCompareB(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-green-500"
          >
            <option value="">— Période B —</option>
            {statements.map((s) => (
              <option key={s.id} value={s.id}>
                {s.period_start} → {s.period_end}
              </option>
            ))}
          </select>
        </div>

        {(kpisA || kpisB) && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="text-left py-2 text-xs text-zinc-500 font-medium">
                    Métrique
                  </th>
                  {kpisA && (
                    <th className="text-right py-2 text-xs text-green-400 font-medium">
                      Période A
                    </th>
                  )}
                  {kpisB && (
                    <th className="text-right py-2 text-xs text-blue-400 font-medium">
                      Période B
                    </th>
                  )}
                  {kpisA && kpisB && (
                    <th className="text-right py-2 text-xs text-zinc-500 font-medium">
                      Δ
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {[
                  {
                    label: "P&L Net",
                    getVal: (k: KPIs) => formatEur(k.netPnL),
                    getDiff: (a: KPIs, b: KPIs) => a.netPnL - b.netPnL,
                  },
                  {
                    label: "P&L %",
                    getVal: (k: KPIs) => `${k.pnlPercent.toFixed(2)}%`,
                    getDiff: (a: KPIs, b: KPIs) => a.pnlPercent - b.pnlPercent,
                  },
                  {
                    label: "Volume achats",
                    getVal: (k: KPIs) => formatEur(k.totalBuyAmount),
                  },
                  {
                    label: "Volume ventes",
                    getVal: (k: KPIs) => formatEur(k.totalSellAmount),
                  },
                  {
                    label: "Intérêts",
                    getVal: (k: KPIs) => formatEur(k.totalInterestEarned),
                  },
                  {
                    label: "Score risque",
                    getVal: (k: KPIs) => `${k.riskScore.overall}/100`,
                  },
                ].map((row) => {
                  const diff =
                    row.getDiff && kpisA && kpisB
                      ? row.getDiff(kpisA, kpisB)
                      : null;
                  return (
                    <tr key={row.label}>
                      <td className="py-2.5 text-zinc-400">{row.label}</td>
                      {kpisA && (
                        <td className="py-2.5 text-right text-white font-mono">
                          {row.getVal(kpisA)}
                        </td>
                      )}
                      {kpisB && (
                        <td className="py-2.5 text-right text-white font-mono">
                          {row.getVal(kpisB)}
                        </td>
                      )}
                      {kpisA && kpisB && (
                        <td
                          className={`py-2.5 text-right font-mono text-xs ${diff === null ? "text-zinc-600" : diff >= 0 ? "text-green-400" : "text-red-400"}`}
                        >
                          {diff !== null
                            ? `${diff >= 0 ? "+" : ""}${diff.toFixed(2)}`
                            : "—"}
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {!kpisA && !kpisB && (
          <p className="text-sm text-zinc-500 text-center py-4">
            Sélectionnez deux périodes pour comparer
          </p>
        )}
      </div>
    </div>
  );
}
