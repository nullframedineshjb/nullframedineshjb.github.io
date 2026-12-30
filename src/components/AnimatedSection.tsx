import { useEffect, useRef, useState, type ReactNode } from 'react';

type DirectionMode = 'up' | 'down' | 'left' | 'right' | 'aware';

interface AnimatedSectionProps {
  children: ReactNode;
  direction?: DirectionMode;
  delayMs?: number;
  className?: string;
}

let currentScrollDir: 'down' | 'up' = 'down';
let listenerAttached = false;
let lastY = 0;

function ensureScrollDirectionTracker() {
  if (typeof window === 'undefined' || listenerAttached) return;
  listenerAttached = true;
  lastY = window.scrollY;
  document.documentElement.dataset.scrollDir = currentScrollDir;
  let ticking = false;

  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        if (Math.abs(y - lastY) > 2) {
          const nextDir = y >= lastY ? 'down' : 'up';
          if (nextDir !== currentScrollDir) {
            currentScrollDir = nextDir;
            document.documentElement.dataset.scrollDir = nextDir;
          }
          lastY = y;
        }
        ticking = false;
      });
    },
    { passive: true },
  );
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    typeof IntersectionObserver === 'undefined'
  );
}

/**
 * Crypgo-inspired directional scroll-triggered animation wrapper.
 * Supports upward, downward, horizontal, and direction-aware entrances
 * using GPU-composited transform and opacity.
 */
export function AnimatedSection({
  children,
  direction = 'aware',
  delayMs = 0,
  className = '',
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(prefersReducedMotion);

  useEffect(() => {
    ensureScrollDirectionTracker();
    if (visible) return;

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`anim-block anim--${direction} ${
        visible ? 'anim-block--visible' : 'anim-block--hidden'
      } ${className}`.trim()}
    >
      {children}
    </div>
  );
}
