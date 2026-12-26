import gsap from 'gsap';

export const EASE = {
  slow: 'cubic-bezier(0.16, 1, 0.3, 1)',
  reveal: 'cubic-bezier(0.22, 1, 0.36, 1)',
  magnetic: 'cubic-bezier(0.25, 1, 0.5, 1)',
  exit: 'cubic-bezier(0.65, 0, 0.35, 1)',
} as const;

export const DURATION = {
  instant: 0.15,
  fast: 0.3,
  base: 0.6,
  slow: 1,
  cinematic: 1.6,
} as const;

export function initMotionDefaults(): void {
  gsap.defaults({ ease: EASE.reveal, duration: DURATION.base });
}

export const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia(reducedMotionQuery).matches;
}