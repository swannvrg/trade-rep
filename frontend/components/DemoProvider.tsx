'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DEMO_DATA } from '@/data/demoData';

type DemoContextValue = {
  ready: boolean;
  isDemoMode: boolean;
  demoData: typeof DEMO_DATA | null;
  enableDemo: () => void;
  exitDemo: () => void;
};

const DemoContext = createContext<DemoContextValue | null>(null);
const STORAGE_KEY = 'trade-republic-demo-mode';

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);

  useEffect(() => {
    try {
      setIsDemoMode(window.localStorage.getItem(STORAGE_KEY) === '1');
    } finally {
      setReady(true);
    }
  }, []);

  const enableDemo = () => {
    setIsDemoMode(true);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, '1');
    }
  };

  const exitDemo = () => {
    setIsDemoMode(false);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  };

  const value = useMemo<DemoContextValue>(
    () => ({
      ready,
      isDemoMode,
      demoData: isDemoMode ? DEMO_DATA : null,
      enableDemo,
      exitDemo,
    }),
    [isDemoMode, ready],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) {
    throw new Error('useDemo must be used within DemoProvider');
  }
  return context;
}
