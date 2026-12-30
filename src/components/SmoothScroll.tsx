import { useEffect } from 'react';
import Lenis from 'lenis';
import { setLenisInstance } from '../utils/smoothScroll';

/**
 * Enables responsive yet silky smooth wheel scrolling via Lenis while respecting
 * reduced-motion accessibility preferences.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 0.78,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.15,
      touchMultiplier: 1.3,
    });

    document.documentElement.classList.add('lenis');
    setLenisInstance(lenis);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      setLenisInstance(null);
      document.documentElement.classList.remove('lenis');
      lenis.destroy();
    };
  }, []);

  return null;
}
