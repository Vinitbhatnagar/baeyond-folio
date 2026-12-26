import { useEffect, useState } from 'react';
import { reducedMotionQuery } from '../animations/motionConfig';

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(reducedMotionQuery).matches;
  });

  useEffect(() => {
    const mql = window.matchMedia(reducedMotionQuery);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  return reduced;
}