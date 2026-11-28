import { useCallback, useMemo } from 'react';
import { ScrollContext, lenisRef } from './scrollStore.js';

export function ScrollProvider({ children }) {
  const scrollTo = useCallback((target, options = {}) => {
    const node = typeof target === 'string' ? document.querySelector(target) : target;
    if (!node) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(node, { offset: -12, duration: 1.25, ...options });
    } else {
      node.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const value = useMemo(() => ({ scrollTo }), [scrollTo]);

  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>;
}
