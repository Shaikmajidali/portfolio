import { useEffect, useState } from 'react';

const KEY = 'portfolio-theme';

// index.html applies the saved theme before first paint; this keeps React in step with it.
export function useTheme() {
  const [mode, setState] = useState('light');

  useEffect(() => {
    setState(document.documentElement.dataset.mode === 'dark' ? 'dark' : 'light');
  }, []);

  const apply = (next) => {
    document.documentElement.dataset.mode = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#171629' : '#F8F5F0');
    try { localStorage.setItem(KEY, next); } catch { /* storage blocked: theme lasts for this visit */ }
    setState(next);
  };

  const setMode = (next) => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (document.startViewTransition && !still) document.startViewTransition(() => apply(next));
    else apply(next);
  };

  return [mode, setMode];
}
