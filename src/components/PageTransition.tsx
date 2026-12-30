import { useEffect, type ReactNode } from 'react';

interface PageTransitionProps {
  title: string;
  children: ReactNode;
}

/**
 * Applies a subtle page entrance transition and updates document title per route.
 */
export function PageTransition({ title, children }: PageTransitionProps) {
  useEffect(() => {
    document.title = title;
  }, [title]);

  return <div className="page-transition">{children}</div>;
}

