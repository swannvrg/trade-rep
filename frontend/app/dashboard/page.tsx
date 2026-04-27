"use client";

import { useEffect, useState } from "react";
import { getKPIs, getStatements } from "@/lib/api";
import type { KPIs, Statement } from "@/types";
import {
  formatEur,
  formatPct,
  riskColor,
  riskBg,
  formatMonth,
  CHART_COLORS,
} from "@/lib/utils";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useUser } from "@/hooks/useUser";
import { useDemo } from "@/components/DemoProvider";
import { DEMO_APP } from "@/data/demoData";

// Hard-coded demo userId — replace with real auth
export default function DashboardPage() {
  const { userId, loading: authLoading } = useUser();
  const { isDemoMode } = useDemo();
  const [kpis, setKpis] = useState<KPIs | null>(null);
  const [statements, setStatements] = useState<Statement[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isDemoMode) {
      setStatements(DEMO_APP.statements);
      setSelectedIds(DEMO_APP.statements.map((statement) => statement.id));
      setLoading(false);
      return;
    }

    if (!userId) return;
    getStatements(userId)
      .then((s) => {
        setStatements(s);
        setSelectedIds(s.map((x) => x.id));
      })
      .catch(() => setStatements([]));
  }, [isDemoMode, userId]);

  useEffect(() => {
    if (isDemoMode) {
      setKpis(DEMO_APP.kpis);
      setError("");
      setLoading(false);
      return;
    }

    if (!userId) return;
    setLoading(true);
    getKPIs(userId, selectedIds.length ? selectedIds : undefined)
      .then((k) => {
        setKpis(k);
        setError("");
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [isDemoMode, selectedIds, userId]);

  const toggleStatement = (id: string) =>
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  if ((authLoading && !isDemoMode) || loading) return <LoadingScreen />;
  if (error) return <ErrorScreen message={error} />;
  if (!kpis) return null;

  const pnlPositive = kpis.netPnL >= 0;
  const tradingPositive = kpis.tradingPnL >= 0;

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Dashboard</h1>
          <p className="text-sm text-zinc-500 mt-0.5">
            Analyse de votre portefeuille Trade Republic
          </p>
        </div>
        <a href="/upload" className="btn-primary">
          + Importer PDF
        </a>
      </div>

      {/* Period selector */}
      {statements.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {statements.map((s) => (
            <button
              key={s.id}
              onClick={() => toggleStatement(s.id)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                selectedIds.includes(s.id)
                  ? "bg-green-500/10 border-green-500/40 text-green-400"
                  : "border-zinc-700 text-zinc-500 hover:border-zinc-500"
              }`}
            >
              {s.period_start} → {s.period_end}
            </button>
          ))}
        </div>
      )}

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="P&L net"
          value={formatEur(kpis.netPnL)}
          sub={formatPct(kpis.pnlPercent)}
          positive={pnlPositive}
        />
        <KpiCard
          label="P&L Trading"
          value={formatEur(kpis.tradingPnL)}
          sub={`Achats: ${formatEur(kpis.totalBuyAmount)}`}
          positive={tradingPositive}
        />
        <KpiCard
          label="Intérêts gagnés"
          value={formatEur(kpis.totalInterestEarned)}
          sub={`Dividendes: ${formatEur(kpis.totalDividendsEarned)}`}
          positive
        />
        <KpiCard
          label="Score de risque"
          value={`${kpis.riskScore.overall}/100`}
          sub={kpis.riskScore.label}
          positive={kpis.riskScore.overall < 50}
          valueClass={riskColor(kpis.riskScore.overall)}
        />
      </div>

      {/* Secondary KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Virements entrants"
          value={formatEur(kpis.netTransferredIn)}
        />
        <KpiCard
          label="Virements sortants"
          value={formatEur(kpis.netTransferredOut)}
          positive={false}
        />
        <KpiCard label="Volume achat" value={formatEur(kpis.totalBuyAmount)} />
        <KpiCard label="Volume vente" value={formatEur(kpis.totalSellAmount)} />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Balance trend */}
        <div className="card p-4 lg:col-span-2">
          <p className="label mb-4">Évolution du solde</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={kpis.balanceTrend}>
              <defs>
                <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="date"
                tick={{ fill: "#71717a", fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => v.slice(5)}
              />
              <YAxis
                tick={{ fill: "#71717a", fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `€${(v / 1000).toFixed(1)}k`}
                width={52}
              />
              <Tooltip
                formatter={(v: number) => [formatEur(v), "Solde"]}
                contentStyle={{
                  background: "#1a1a1a",
                  border: "1px solid #2a2a2a",
                  borderRadius: 8,
                }}
                labelStyle={{ color: "#a1a1aa" }}
              />
              <Area
                type="monotone"
                dataKey="balance"
                stroke="#22c55e"
                strokeWidth={2}
                fill="url(#balGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Asset allocation pie */}
        {/* Asset allocation pie */}
        <div className="card p-4">
          <p className="label mb-4">Allocation actifs</p>
          {kpis.assetAllocation.length > 0 ? (
            (() => {
              const total = kpis.assetAllocation.reduce(
                (s, a) => s + a.invested,
                0,
              );
              return (
                <div className="flex flex-col gap-4">
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={kpis.assetAllocation}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={3}
                        dataKey="invested"
                        nameKey="name"
                        label={({
                          cx,
                          cy,
                          midAngle,
                          innerRadius,
                          outerRadius,
                          index,
                        }) => {
                          const RADIAN = Math.PI / 180;
                          const r =
                            innerRadius + (outerRadius - innerRadius) * 0.5;
                          const x = cx + r * Math.cos(-midAngle * RADIAN);
                          const y = cy + r * Math.sin(-midAngle * RADIAN);
                          const pct =
                            (kpis.assetAllocation[index].invested / total) *
                            100;
                          if (pct < 8) return null;
                          return (
                            <text
                              x={x}
                              y={y}
                              fill="white"
                              textAnchor="middle"
                              dominantBaseline="central"
                              fontSize={11}
                              fontWeight={600}
                            >
                              {pct.toFixed(0)}%
                            </text>
                          );
                        }}
                        labelLine={false}
                      >
                        {kpis.assetAllocation.map((_, i) => (
                          <Cell
                            key={i}
                            fill={CHART_COLORS[i % CHART_COLORS.length]}
                            stroke="transparent"
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(v: number, name) => [formatEur(v), name]}
                        contentStyle={{
                          background: "#bfbfbf",
                          border: "1px solid #2a2a2a",
                          borderRadius: 8,
                          fontSize: 12,
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>

                  {/* Custom legend */}
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                    {kpis.assetAllocation.map((a, i) => {
                      const pct = ((a.invested / total) * 100).toFixed(1);
                      return (
                        <div
                          key={i}
                          className="flex items-center gap-2 min-w-0"
                        >
                          <div
                            className="w-2 h-2 rounded-full flex-shrink-0"
                            style={{
                              background: CHART_COLORS[i % CHART_COLORS.length],
                            }}
                          />
                          <div className="flex flex-col min-w-0">
                            <span className="text-xs text-zinc-300 truncate leading-tight">
                              {a.name}
                            </span>
                            <span className="text-xs text-zinc-500 leading-tight">
                              {pct}% · {formatEur(a.invested, 0)}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="h-[220px] flex items-center justify-center text-zinc-600 text-sm">
              Aucune position ouverte
            </div>
          )}
        </div>
      </div>

      {/* Cash flow bar chart */}
      <div className="card p-4">
        <p className="label mb-4">Flux de trésorerie mensuel</p>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={kpis.cashFlowByMonth} barGap={2}>
            <XAxis
              dataKey="month"
              tick={{ fill: "#71717a", fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={formatMonth}
            />
            <YAxis
              tick={{ fill: "#71717a", fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `€${(v / 1000).toFixed(1)}k`}
              width={52}
            />
            <Tooltip
              formatter={(v: number, name) => [
                formatEur(v),
                name === "in" ? "Entrées" : "Sorties",
              ]}
              contentStyle={{
                background: "#1a1a1a",
                border: "1px solid #2a2a2a",
                borderRadius: 8,
              }}
            />
            <Bar
              dataKey="in"
              fill="#22c55e"
              radius={[3, 3, 0, 0]}
              opacity={0.85}
            />
            <Bar
              dataKey="out"
              fill="#ef4444"
              radius={[3, 3, 0, 0]}
              opacity={0.85}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Risk + Decisions row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RiskPanel risk={kpis.riskScore} />
        <DecisionsPanel decisions={kpis.decisions} />
      </div>
    </div>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────

function KpiCard({
  label,
  value,
  sub,
  positive,
  valueClass,
}: {
  label: string;
  value: string;
  sub?: string;
  positive?: boolean;
  valueClass?: string;
}) {
  return (
    <div className="card p-4">
      <p className="label">{label}</p>
      <p className={`value-lg mt-1.5 ${valueClass ?? ""}`}>{value}</p>
      {sub && (
        <p
          className={`text-xs mt-0.5 ${
            positive === undefined
              ? "text-zinc-500"
              : positive
                ? "text-green-400"
                : "text-red-400"
          }`}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

function RiskPanel({ risk }: { risk: KPIs["riskScore"] }) {
  const bars = [
    { label: "Concentration", value: risk.concentration },
    { label: "Volatilité", value: risk.volatility },
    { label: "Diversification", value: risk.diversification },
  ];
  return (
    <div className={`card p-4 border ${riskBg(risk.overall)}`}>
      <div className="flex items-center justify-between mb-4">
        <p className="label">Score de risque</p>
        <span className={`text-2xl font-bold ${riskColor(risk.overall)}`}>
          {risk.overall}/100
        </span>
      </div>
      <div className="space-y-3 mb-4">
        {bars.map((b) => (
          <div key={b.label}>
            <div className="flex justify-between text-xs text-zinc-500 mb-1">
              <span>{b.label}</span>
              <span>{b.value.toFixed(0)}%</span>
            </div>
            <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  b.value >= 75
                    ? "bg-red-500"
                    : b.value >= 50
                      ? "bg-orange-500"
                      : b.value >= 25
                        ? "bg-yellow-500"
                        : "bg-green-500"
                }`}
                style={{ width: `${b.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      {risk.breakdown.length > 0 && (
        <ul className="space-y-1.5">
          {risk.breakdown.map((msg, i) => (
            <li key={i} className="text-xs text-zinc-400 flex gap-2">
              <span className="text-orange-400 shrink-0">⚠</span>
              {msg}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function DecisionsPanel({ decisions }: { decisions: KPIs["decisions"] }) {
  return (
    <div className="card p-4 space-y-4">
      <p className="label">Analyse des décisions</p>

      {decisions.good.length > 0 && (
        <div>
          <p className="text-xs font-medium text-green-400 mb-2">
            ✓ Bonnes décisions
          </p>
          <ul className="space-y-2">
            {decisions.good.map((d, i) => (
              <li
                key={i}
                className="bg-green-500/5 border border-green-500/20 rounded-lg px-3 py-2"
              >
                <p className="text-sm text-white">{d.label}</p>
                <p className="text-xs text-zinc-500 mt-0.5">{d.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {decisions.bad.length > 0 && (
        <div>
          <p className="text-xs font-medium text-red-400 mb-2">
            ✗ Points à améliorer
          </p>
          <ul className="space-y-2">
            {decisions.bad.map((d, i) => (
              <li
                key={i}
                className="bg-red-500/5 border border-red-500/20 rounded-lg px-3 py-2"
              >
                <p className="text-sm text-white">{d.label}</p>
                <p className="text-xs text-zinc-500 mt-0.5">{d.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {decisions.warnings.length > 0 && (
        <div>
          <p className="text-xs font-medium text-orange-400 mb-2">⚠ Alertes</p>
          <ul className="space-y-1.5">
            {decisions.warnings.map((w, i) => (
              <li key={i} className="text-xs text-zinc-400 flex gap-2">
                <span className="text-orange-400 shrink-0 mt-0.5">→</span>
                {w}
              </li>
            ))}
          </ul>
        </div>
      )}

      {decisions.improvements.length > 0 && (
        <div>
          <p className="text-xs font-medium text-blue-400 mb-2">
            💡 Améliorations
          </p>
          <ul className="space-y-1.5">
            {decisions.improvements.map((s, i) => (
              <li key={i} className="text-xs text-zinc-400 flex gap-2">
                <span className="text-blue-400 shrink-0 mt-0.5">→</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function LoadingScreen() {
  return (
    <div className="flex items-center justify-center h-full min-h-[60vh]">
      <div className="text-center space-y-3">
        <div className="w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm text-zinc-500">Chargement des données…</p>
      </div>
    </div>
  );
}

function ErrorScreen({ message }: { message: string }) {
  return (
    <div className="flex items-center justify-center h-full min-h-[60vh]">
      <div className="card p-6 max-w-sm text-center space-y-3">
        <p className="text-2xl">⚠</p>
        <p className="text-sm text-zinc-300">{message}</p>
        <a href="/upload" className="btn-primary inline-block">
          Importer un relevé
        </a>
      </div>
    </div>
  );
}
