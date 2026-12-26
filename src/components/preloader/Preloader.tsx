import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './Preloader.css';

export interface PreloaderProps {
  /** Disable preloader entirely (useful during development). */
  disabled?: boolean;
  /** Called when the preloader has fully completed and unmounted. */
  onComplete?: () => void;
}

const WORD = 'BÆYOND';
const SUBTITLE = 'THINK BEYOND. BUILD BETTER.';

export default function Preloader({ disabled = false, onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [done, setDone] = useState(disabled);

  useEffect(() => {
    if (disabled) {
      onComplete?.();
      return;
    }
    const root = rootRef.current;
    if (!root) return;

    const chars = wordRef.current?.querySelectorAll<HTMLSpanElement>('.preloader__char') ?? [];

    if (reduced) {
      // Instant reveal, no animation
      gsap.set([orbRef.current, wordRef.current, indicatorRef.current, subtitleRef.current], { opacity: 1, y: 0, scale: 1 });
      const t = setTimeout(() => {
        setDone(true);
        onComplete?.();
      }, 400);
      return () => clearTimeout(t);
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setDone(true);
        onComplete?.();
      },
    });

    tl.fromTo(orbRef.current, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.8, ease: 'power2.out' })
      .to(wordRef.current, { opacity: 1, duration: 0.2 }, '-=0.2')
      .fromTo(chars, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out' }, '-=0.2')
      .to(indicatorRef.current, { opacity: 1, duration: 0.3 }, '-=0.1');

    const bar = indicatorRef.current;
    if (bar) {
      const fill = document.createElement('span');
      fill.style.position = 'absolute';
      fill.style.left = '0';
      fill.style.top = '0';
      fill.style.height = '100%';
      fill.style.width = '0%';
      fill.style.background = 'var(--color-accent)';
      bar.appendChild(fill);
      tl.to(fill, { width: '100%', duration: 0.9, ease: 'power2.inOut' }, '-=0.6');
    }

    tl.to(subtitleRef.current, { opacity: 1, duration: 0.6, ease: 'power2.out' }, '-=0.2')
      .to(root, { opacity: 0, duration: 0.6, ease: 'power2.inOut', delay: 0.3 });

    return () => {
      tl.kill();
    };
  }, [disabled, reduced, onComplete]);

  if (done) return null;

  return (
    <div ref={rootRef} className="preloader" aria-hidden="true">
      <div ref={orbRef} className="preloader__orb" />
      <div ref={wordRef} className="preloader__word">
        {WORD.split('').map((c, i) => (
          <span key={i} className="preloader__char">
            {c}
          </span>
        ))}
      </div>
      <div ref={indicatorRef} className="preloader__indicator" />
      <div ref={subtitleRef} className="preloader__subtitle">
        {SUBTITLE}
      </div>
    </div>
  );
}