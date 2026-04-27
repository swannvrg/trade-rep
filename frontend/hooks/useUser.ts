'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { useDemo } from '@/components/DemoProvider';

export function useUser() {
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { ready, isDemoMode } = useDemo();

  useEffect(() => {
    if (!ready) return;
    if (isDemoMode) {
      setUserId('demo-user');
      setLoading(false);
      return;
    }

    const supabase = createClient();
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        router.push('/login');
      } else {
        setUserId(data.session.user.id);
      }
      setLoading(false);
    });
  }, [isDemoMode, ready, router]);

  return { userId, loading };
}