import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Hero.css';

export default function Hero() {
  const nameRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) {
      gsap.set([nameRef.current, taglineRef.current, bodyRef.current, metaRef.current], { opacity: 1, y: 0 });
      return;
    }
    const tl = gsap.timeline({ delay: 0.6 });
    tl.fromTo(nameRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' })
      .fromTo(taglineRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.5')
      .fromTo(bodyRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, '-=0.4')
      .fromTo(metaRef.current, { opacity: 0 }, { opacity: 1, duration: 0.6 }, '-=0.2');
    return () => { tl.kill(); };
  }, [reduced]);

  return (
    <section className="hero">
      <div className="hero__content">
        <h1 ref={nameRef} className="hero__name">VINIT BHATNAGAR®</h1>
        <p ref={taglineRef} className="hero__tagline">INDEPENDENT DEVELOPER / CREATIVE TECHNOLOGIST</p>
        <p ref={bodyRef} className="hero__body">
          I BUILD THINGS<br />BEYOND<br />THE ORDINARY.<br />
          <span className="hero__sub">Full-stack developer. Vibe coder. Digital experience builder.</span>
        </p>
      </div>
      <div ref={metaRef} className="hero__meta">
        <span>BASED IN SURAT, INDIA</span>
        <span>SCROLL TO EXPLORE</span>
      </div>
    </section>
  );
}
