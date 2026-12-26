import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

interface LoadingContextValue {
  progress: number;
  ready: boolean;
  error: string | null;
  bump: (value: number) => void;
  retry: () => void;
}

const LoadingContext = createContext<LoadingContextValue | null>(null);

export function useLoading() {
  const ctx = useContext(LoadingContext);
  if (!ctx) throw new Error('useLoading must be used within LoadingProvider');
  return ctx;
}

export function LoadingProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const readyRef = useRef(false);

  const bump = useCallback((value: number) => {
    setProgress((prev) => Math.max(prev, Math.min(100, value)));
  }, []);

  const retry = useCallback(() => {
    setError(null);
    setProgress(0);
    setReady(false);
    readyRef.current = false;
  }, []);

  // Fallback progress so the preloader never stalls when there are no tracked assets.
  useEffect(() => {
    const start = performance.now();
    const id = window.setInterval(() => {
      const elapsed = performance.now() - start;
      const target = Math.min(100, (elapsed / 1800) * 100);
      bump(target);
      if (elapsed >= 1800 && !readyRef.current) {
        readyRef.current = true;
        setReady(true);
        window.clearInterval(id);
      }
    }, 50);
    return () => window.clearInterval(id);
  }, [bump]);

  // Failure guard: if nothing completes within 10s, surface an error.
  useEffect(() => {
    const id = window.setTimeout(() => {
      if (!readyRef.current) setError('Loading timed out. Please retry.');
    }, 10000);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (ready) readyRef.current = true;
  }, [ready]);

  return (
    <LoadingContext.Provider value={{ progress, ready, error, bump, retry }}>
      {children}
    </LoadingContext.Provider>
  );
}
