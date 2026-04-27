'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { UserBlock } from '@/components/UserBlock';
import { useDemo } from '@/components/DemoProvider';

const NAV_ITEMS = [
  { href: '/dashboard', icon: '⬛', label: 'Dashboard' },
  { href: '/upload', icon: '📄', label: 'Import PDF' },
  { href: '/transactions', icon: '↕', label: 'Transactions' },
  { href: '/portfolio', icon: '◎', label: 'Portefeuille' },
  { href: '/risk', icon: '⚠', label: 'Risques' },
  { href: '/chat', icon: '✦', label: 'AI Conseil' },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { ready, isDemoMode, exitDemo } = useDemo();

  const handleExitDemo = () => {
    exitDemo();
    router.push('/login');
  };

  if (pathname === '/login') {
    return (
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(34,197,94,0.14),_transparent_36%),linear-gradient(180deg,#08110b_0%,#0f0f0f_40%,#090909_100%)] text-white relative overflow-hidden">
        {ready && isDemoMode && (
          <div className="fixed top-4 left-1/2 z-50 -translate-x-1/2 rounded-full border border-green-500/25 bg-green-500/10 px-4 py-2 text-xs text-green-300 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur">
            <span className="mr-2">⚡ Mode Démo — données fictives à titre illustratif</span>
            <button onClick={handleExitDemo} className="text-green-200 hover:text-white transition-colors">
              ✕ Quitter
            </button>
          </div>
        )}
        {children}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#0f0f0f] text-white">
      <aside className="w-56 shrink-0 border-r border-zinc-800 flex flex-col bg-[#111111]">
        <div className="px-5 py-5 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-green-500 flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M2 10L5 7L7.5 9.5L12 4"
                  stroke="white"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="font-semibold text-sm text-white">TR Dashboard</span>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
            >
              <span className="text-xs w-4 text-center">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <UserBlock />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {ready && isDemoMode && (
          <div className="border-b border-green-500/20 bg-green-500/10 px-6 py-2.5 flex items-center justify-between gap-3">
            <div className="text-xs text-green-200">
              <span className="font-semibold uppercase tracking-[0.18em] text-green-300">Mode Démo</span>
              <span className="ml-2 text-green-100/80">— données fictives à titre illustratif</span>
            </div>
            <button
              onClick={handleExitDemo}
              className="text-xs px-3 py-1.5 rounded-full border border-green-400/30 text-green-200 hover:bg-green-400/10 transition-colors"
            >
              ✕ Quitter la démo
            </button>
          </div>
        )}
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
