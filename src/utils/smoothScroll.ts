import type Lenis from 'lenis';

let lenisInstance: Lenis | null = null;

export function setLenisInstance(instance: Lenis | null) {
  lenisInstance = instance;
}

export function stopSmoothScroll() {
  lenisInstance?.stop();
}

export function startSmoothScroll() {
  lenisInstance?.start();
}

export function smoothScrollToId(id: string) {
  const target = document.getElementById(id);
  if (!target) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(target, { offset: -86, duration: 0.85 });
    return;
  }

  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function smoothScrollToTop() {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { duration: 0.8 });
    return;
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}
