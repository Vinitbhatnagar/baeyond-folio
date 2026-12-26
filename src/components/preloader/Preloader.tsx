import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useLoading } from '../../context/LoadingContext';
import './Preloader.css';

export interface PreloaderProps {
  disabled?: boolean;
  onComplete?: () => void;
}

const WORD = 'BÆYOND';
const SUBTITLE = 'THINK BEYOND. BUILD BETTER.';

export default function Preloader({ disabled = false, onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { progress, ready, error, retry } = useLoading();
  const [done, setDone] = useState(disabled);
  const startedExit = useRef(false);

  // Track actual loading progress into the fill bar.
  useEffect(() => {
    if (fillRef.current) {
      fillRef.current.style.width = `${progress}%`;
    }
  }, [progress]);

  useEffect(() => {
    if (disabled) {
      onComplete?.();
      return;
    }
    const root = rootRef.current;
    if (!root) return;

    const chars = wordRef.current?.querySelectorAll<HTMLSpanElement>('.preloader__char') ?? [];

    if (reduced) {
      gsap.set([orbRef.current, wordRef.current, indicatorRef.current, subtitleRef.current, statusRef.current], {
        opacity: 1,
        y: 0,
        scale: 1,
      });
      const t = setTimeout(() => {
        setDone(true);
        onComplete?.();
      }, 400);
      return () => clearTimeout(t);
    }

    const tl = gsap.timeline();
    tl.fromTo(orbRef.current, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.8, ease: 'power2.out' })
      .to(wordRef.current, { opacity: 1, duration: 0.2 }, '-=0.2')
      .fromTo(chars, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out' }, '-=0.2')
      .to(indicatorRef.current, { opacity: 1, duration: 0.3 }, '-=0.1')
      .to(statusRef.current, { opacity: 1, duration: 0.3 }, '-=0.1');

    return () => {
      tl.kill();
    };
  }, [disabled, reduced, onComplete]);

  // Exit when ready.
  useEffect(() => {
    if (disabled || !ready || startedExit.current) return;
    startedExit.current = true;
    const root = rootRef.current;
    if (!root) return;
    gsap.to(subtitleRef.current, { opacity: 1, duration: 0.6, ease: 'power2.out' });
    gsap.to(root, {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.inOut',
      delay: 0.4,
      onComplete: () => {
        setDone(true);
        onComplete?.();
      },
    });
  }, [ready, disabled, onComplete]);

  if (done) return null;

  return (
    <div ref={rootRef} className="preloader" aria-hidden="true" role="status" aria-live="polite">
      <div ref={orbRef} className="preloader__orb" />
      <div ref={wordRef} className="preloader__word">
        {WORD.split('').map((c, i) => (
          <span key={i} className="preloader__char">
            {c}
          </span>
        ))}
      </div>
      <div ref={indicatorRef} className="preloader__indicator">
        <span ref={fillRef} className="preloader__fill" />
      </div>
      <div ref={statusRef} className="preloader__status">
        {error ? (
          <button type="button" className="preloader__retry" onClick={retry}>
            {error} Retry
          </button>
        ) : (
          <span>{Math.round(progress)}%</span>
        )}
      </div>
      <div ref={subtitleRef} className="preloader__subtitle">
        {SUBTITLE}
      </div>
    </div>
  );
}
