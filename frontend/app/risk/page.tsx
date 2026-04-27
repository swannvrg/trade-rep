'use client';

import { useEffect, useState } from 'react';
import { getKPIs } from '@/lib/api';
import type { KPIs } from '@/types';
import { formatEur, riskColor, riskBg, cn } from '@/lib/utils';
import { useUser } from '@/hooks/useUser';
import { useDemo } from '@/components/DemoProvider';
import { DEMO_APP } from '@/data/demoData';



const RISK_LEVELS = [
  { label: 'Low', range: '0–24', color: 'text-green-400', bg: 'bg-green-500' },
  { label: 'Medium', range: '25–49', color: 'text-yellow-400', bg: 'bg-yellow-500' },
  { label: 'High', range: '50–74', color: 'text-orange-400', bg: 'bg-orange-500' },
  { label: 'Very High', range: '75–100', color: 'text-red-400', bg: 'bg-red-500' },
];

export default function RiskPage() {
  const { userId } = useUser();
  const { isDemoMode } = useDemo();
  const [kpis, setKpis] = useState<KPIs | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isDemoMode) {
      setKpis(DEMO_APP.kpis);
      setLoading(false);
      return;
    }

    if (!userId) return;
    getKPIs(userId)
      .then(setKpis)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [isDemoMode, userId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!kpis) {
    return (
      <div className="p-6 text-center text-zinc-500 text-sm">
        Importez un relevé pour voir l'analyse de risque.{' '}
        <a href="/upload" className="text-green-400 hover:underline">Importer →</a>
      </div>
    );
  }

  const { riskScore, decisions, assetAllocation } = kpis;

  const riskDimensions = [
    {
      label: 'Concentration',
      value: riskScore.concentration,
      desc: 'Part du capital dans l\'actif le plus important',
      tip: 'Diversifiez dans au moins 5 actifs non corrélés pour réduire ce risque.',
    },
    {
      label: 'Volatilité / Activité',
      value: riskScore.volatility,
      desc: 'Fréquence des trades — plus c\'est élevé, plus c\'est risqué',
      tip: 'Limitez les trades à court terme et adoptez une stratégie DCA.',
    },
    {
      label: 'Diversification insuffisante',
      value: riskScore.diversification,
      desc: 'Manque de variété géographique, sectorielle et d\'actifs',
      tip: 'Ajoutez des ETF obligataires, or, et géographies différentes.',
    },
    {
      label: 'Levier',
      value: riskScore.leverage,
      desc: 'Utilisation du levier (0 sur Trade Republic standard)',
      tip: 'Aucun levier détecté — bon point.',
    },
  ];

  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-xl font-semibold text-white">Analyse des risques</h1>
        <p className="text-sm text-zinc-500 mt-0.5">Détail complet · Alertes · Prévention</p>
      </div>

      {/* Global score */}
      <div className={cn('card p-6 border', riskBg(riskScore.overall))}>
        <div className="flex items-start justify-between mb-6">
          <div>
            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Score de risque global</p>
            <p className={cn('text-5xl font-bold', riskColor(riskScore.overall))}>
              {riskScore.overall}
              <span className="text-2xl text-zinc-600 font-normal">/100</span>
            </p>
            <p className={cn('text-sm font-medium mt-1', riskColor(riskScore.overall))}>
              {riskScore.label}
            </p>
          </div>
          {/* Risk meter */}
          <div className="w-32 space-y-1.5">
            {RISK_LEVELS.map((level) => {
              const active = level.label === riskScore.label;
              return (
                <div
                  key={level.label}
                  className={cn(
                    'flex items-center gap-2 px-2.5 py-1.5 rounded-lg transition-opacity',
                    active ? 'opacity-100' : 'opacity-30',
                  )}
                >
                  <div className={cn('w-2 h-2 rounded-full', level.bg)} />
                  <span className={cn('text-xs font-medium', level.color)}>{level.label}</span>
                  <span className="text-xs text-zinc-600 ml-auto">{level.range}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
          <div
            className={cn(
              'h-full rounded-full transition-all',
              riskScore.overall >= 75 ? 'bg-red-500' :
              riskScore.overall >= 50 ? 'bg-orange-500' :
              riskScore.overall >= 25 ? 'bg-yellow-500' : 'bg-green-500',
            )}
            style={{ width: `${riskScore.overall}%` }}
          />
        </div>
      </div>

      {/* Risk dimensions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {riskDimensions.map((dim) => (
          <div key={dim.label} className="card p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-white">{dim.label}</p>
                <p className="text-xs text-zinc-500 mt-0.5">{dim.desc}</p>
              </div>
              <span className={cn('text-lg font-bold shrink-0', riskColor(dim.value))}>
                {dim.value.toFixed(0)}
              </span>
            </div>
            <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className={cn(
                  'h-full rounded-full',
                  dim.value >= 75 ? 'bg-red-500' :
                  dim.value >= 50 ? 'bg-orange-500' :
                  dim.value >= 25 ? 'bg-yellow-500' : 'bg-green-500',
                )}
                style={{ width: `${dim.value}%` }}
              />
            </div>
            <div className="flex gap-2 bg-zinc-900/60 rounded-lg px-3 py-2">
              <span className="text-blue-400 text-xs shrink-0 mt-0.5">💡</span>
              <p className="text-xs text-zinc-400">{dim.tip}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Alerts */}
      {(riskScore.breakdown.length > 0 || decisions.warnings.length > 0) && (
        <div className="card p-5 space-y-3">
          <p className="text-sm font-medium text-white flex items-center gap-2">
            <span className="text-orange-400">⚠</span>
            Alertes actives
          </p>
          <ul className="space-y-2.5">
            {[...riskScore.breakdown, ...decisions.warnings].map((w, i) => (
              <li key={i} className="bg-orange-500/5 border border-orange-500/20 rounded-lg px-3 py-2.5 text-sm text-zinc-300 flex gap-2">
                <span className="text-orange-400 shrink-0">→</span>
                {w}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Concentration detail */}
      {assetAllocation.length > 0 && (
        <div className="card p-5 space-y-3">
          <p className="text-sm font-medium text-white">Concentration par actif</p>
          <div className="space-y-3">
            {assetAllocation.map((asset, i) => {
              const isConcentrated = asset.percent > 40;
              return (
                <div key={asset.isin}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <div className="flex items-center gap-2">
                      {isConcentrated && <span className="text-orange-400">⚠</span>}
                      <span className="text-zinc-300">{asset.name}</span>
                      <span className="text-zinc-600 font-mono">{asset.isin}</span>
                    </div>
                    <div className="flex gap-3 text-zinc-400">
                      <span>{formatEur(asset.invested)}</span>
                      <span className={isConcentrated ? 'text-orange-400 font-semibold' : 'text-zinc-400'}>
                        {asset.percent.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                  <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                      className={cn('h-full rounded-full', isConcentrated ? 'bg-orange-500' : 'bg-green-500')}
                      style={{ width: `${asset.percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Prevention checklist */}
      <div className="card p-5 space-y-4">
        <p className="text-sm font-medium text-white">Checklist de prévention</p>
        <div className="space-y-2.5">
          {[
            { check: assetAllocation.length >= 5, label: 'Portefeuille diversifié (5+ actifs)' },
            { check: (assetAllocation[0]?.percent ?? 100) < 50, label: 'Aucun actif > 50% du portefeuille' },
            { check: riskScore.volatility < 50, label: 'Activité de trading raisonnable (< 5 trades/mois)' },
            { check: kpis.totalInterestEarned > 0, label: 'Cash productif (intérêts gagnés)' },
            { check: kpis.tradingPnL >= 0, label: 'P&L trading positif' },
            { check: true, label: 'Pas de levier utilisé' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className={cn(
                'w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0',
                item.check ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400',
              )}>
                {item.check ? '✓' : '✗'}
              </div>
              <p className={cn('text-sm', item.check ? 'text-zinc-300' : 'text-zinc-400')}>
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA chat */}
      <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-white">Besoin de conseils personnalisés ?</p>
          <p className="text-xs text-zinc-500 mt-0.5">
            Notre IA peut analyser vos risques en détail et proposer un plan d'action.
          </p>
        </div>
        <a href="/chat" className="btn-primary shrink-0 text-sm">
          Demander à l'IA →
        </a>
      </div>
    </div>
  );
}
