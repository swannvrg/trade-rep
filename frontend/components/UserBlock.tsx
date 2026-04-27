'use client';

import { createClient } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useDemo } from '@/components/DemoProvider';

export function UserBlock() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const { isDemoMode, exitDemo } = useDemo();

  useEffect(() => {
    if (isDemoMode) {
      setEmail('Démo');
      return;
    }

    const supabase = createClient();
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user?.email) setEmail(data.session.user.email);
    });
  }, [isDemoMode]);

  const logout = async () => {
    if (isDemoMode) {
      exitDemo();
      router.push('/login');
      return;
    }

    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/login');
  };

  return (
    <div className="px-4 py-4 border-t border-zinc-800 flex items-center justify-between">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-7 h-7 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 text-xs font-semibold shrink-0">
          {email ? email[0].toUpperCase() : '?'}
        </div>
        <p className="text-xs text-zinc-400 truncate">{isDemoMode ? 'Mode démo' : email || '…'}</p>
      </div>
      <button
        onClick={logout}
        className="text-xs text-zinc-600 hover:text-red-400 transition-colors shrink-0 ml-2"
      >
        {isDemoMode ? 'Quitter la démo' : 'Logout'}
      </button>
    </div>
  );
}