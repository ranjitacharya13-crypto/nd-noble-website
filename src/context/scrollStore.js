import { createContext, useContext } from 'react';

/** Shared Lenis instance, initialised once in App. */
export const lenisRef = { current: null };

export const ScrollContext = createContext(null);

export function useScrollTo() {
  const context = useContext(ScrollContext);
  return context?.scrollTo ?? ((target) => document.querySelector(target)?.scrollIntoView());
}
