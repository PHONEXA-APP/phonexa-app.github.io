import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { loadProgress, saveProgress, type Progress } from './storage';

/** Resultado de la última partida, para la pantalla de resultado. */
export type LastRun = { streak: number; reason: 'wrong' | 'timeout' | 'saved'; answer?: string; record?: boolean };

type Ctx = {
  progress: Progress;
  update: (fn: (p: Progress) => Progress) => void;
  lastRun: LastRun | null;
  setLastRun: (r: LastRun | null) => void;
};

const ProgressContext = createContext<Ctx | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState(loadProgress);
  const [lastRun, setLastRun] = useState<LastRun | null>(null);

  const update = useCallback((fn: (p: Progress) => Progress) => {
    setProgress(prev => {
      const next = fn(prev);
      saveProgress(next);
      return next;
    });
  }, []);

  const value = useMemo(() => ({ progress, update, lastRun, setLastRun }), [progress, update, lastRun]);
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): Ctx {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress debe usarse dentro de <ProgressProvider>');
  return ctx;
}
