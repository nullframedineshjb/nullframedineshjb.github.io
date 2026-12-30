import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { smoothScrollToId } from '../utils/smoothScroll';

/**
 * Handles smooth anchor scrolling when navigating to a hash section (e.g. /#projects),
 * and resets scroll to top when switching between pages without a hash.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = window.setTimeout(() => {
        smoothScrollToId(id);
      }, 90);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}
