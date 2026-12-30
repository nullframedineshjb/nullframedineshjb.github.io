import { useEffect, useRef } from 'react';

interface LetterGlitchProps {
  glitchColors?: string[];
  glitchSpeed?: number;
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789{}[]<>+-_=*/#@$%&'.split('');
const FONT_SIZE = 15;
const CHAR_WIDTH = 10;
const CHAR_HEIGHT = 20;

interface Cell {
  char: string;
  color: string;
}

/**
 * Animated matrix character visual adapted from dark-minimal-v1.0.0.
 * Renders a calm static matrix grid when prefers-reduced-motion is enabled.
 */
export function LetterGlitch({
  glitchColors = ['#5e4491', '#A78BFA', '#2a2042', '#3a3252'],
  glitchSpeed = 55,
}: LetterGlitchProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cells: Cell[] = [];
    let cols = 0;
    let rows = 0;
    let rafId: number | null = null;
    let lastTick = performance.now();

    const randomChar = () => CHARS[Math.floor(Math.random() * CHARS.length)];
    const randomColor = () => glitchColors[Math.floor(Math.random() * glitchColors.length)];

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      ctx.font = `${FONT_SIZE}px "JetBrains Mono", monospace`;
      ctx.textBaseline = 'top';

      for (let i = 0; i < cells.length; i += 1) {
        const x = (i % cols) * CHAR_WIDTH;
        const y = Math.floor(i / cols) * CHAR_HEIGHT;
        ctx.fillStyle = cells[i].color;
        ctx.fillText(cells[i].char, x, y);
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = window.devicePixelRatio || 1;
      const rect = parent.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.max(1, Math.ceil(rect.width / CHAR_WIDTH));
      rows = Math.max(1, Math.ceil(rect.height / CHAR_HEIGHT));
      cells = Array.from({ length: cols * rows }, () => ({
        char: randomChar(),
        color: randomColor(),
      }));
      draw();
    };

    const tick = (now: number) => {
      if (now - lastTick >= glitchSpeed) {
        const count = Math.max(1, Math.floor(cells.length * 0.04));
        for (let i = 0; i < count; i += 1) {
          const idx = Math.floor(Math.random() * cells.length);
          if (cells[idx]) {
            cells[idx].char = randomChar();
            cells[idx].color = randomColor();
          }
        }
        draw();
        lastTick = now;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    resize();
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 120);
    };
    window.addEventListener('resize', onResize);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
    };
  }, [glitchColors, glitchSpeed]);

  return (
    <div className="glitch-panel" aria-hidden="true">
      <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
      <div className="glitch-vignette" />
    </div>
  );
}

