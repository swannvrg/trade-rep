'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { useDemo } from '@/components/DemoProvider';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const { enableDemo } = useDemo();

  const handle = async () => {
    setLoading(true);
    setError('');
    const supabase = createClient();
    const { error } = isRegister
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setError(error.message);
    } else {
      router.push('/dashboard');
    }
    setLoading(false);
  };

  const handleDemo = () => {
    setDemoLoading(true);
    enableDemo();
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-4xl grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-3xl border border-zinc-800/70 bg-[#121212]/90 p-8 lg:p-10 shadow-[0_20px_80px_rgba(0,0,0,0.45)] backdrop-blur">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-7 h-7 rounded-lg bg-green-500 flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 10L5 7L7.5 9.5L12 4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="font-semibold text-white">TR Dashboard</span>
          </div>

          <div className="space-y-3 mb-7">
            <p className="text-xs uppercase tracking-[0.22em] text-green-400/90">Analyse de portefeuille</p>
            <h1 className="text-3xl lg:text-4xl font-semibold text-white tracking-tight">
              Visualisez votre portefeuille comme un terminal de trading moderne.
            </h1>
            <p className="text-sm lg:text-base text-zinc-400 max-w-xl">
              Importez vos relevés PDF ou explorez instantanément une démo réaliste avec KPI, positions, transactions et score de risque préremplis.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 mb-8">
            
            <button
              onClick={handleDemo}
              disabled={demoLoading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-green-500 bg-transparent px-4 py-2 text-sm font-semibold text-green-400 transition-colors hover:bg-green-500/10 disabled:opacity-50"
            >
              {demoLoading ? 'Chargement…' : '👁 Voir la Démo'}
            </button>
          </div>

          
        </div>

        <div className="card p-8 space-y-5 self-start">
          <div>
            <h2 className="text-lg font-semibold text-white">
              {isRegister ? 'Créer un compte' : 'Connexion'}
            </h2>
            <p className="text-sm text-zinc-500 mt-0.5">
              {isRegister ? 'Accédez à votre dashboard' : 'Bon retour 👋'}
            </p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2 text-sm text-red-400">
              {error}
            </div>
          )}

          <div className="space-y-3">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-green-500"
            />
            <input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handle()}
              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-green-500"
            />
          </div>

          <button onClick={handle} disabled={loading} className="btn-primary w-full">
            {loading ? 'Chargement…' : isRegister ? 'Créer le compte' : 'Se connecter'}
          </button>

          <p className="text-center text-xs text-zinc-500">
            {isRegister ? 'Déjà un compte ?' : 'Pas encore de compte ?'}{' '}
            <button
              onClick={() => setIsRegister(!isRegister)}
              className="text-green-400 hover:underline"
            >
              {isRegister ? 'Se connecter' : "S'inscrire"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}