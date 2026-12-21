import { useCallback, useSyncExternalStore } from 'react';

const STORAGE_KEY = 'y999-theme';
const META_COLORS = { dark: '#050907', light: '#f5f8f4' };
const listeners = new Set();

const subscribe = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
const current = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
const prerendered = () => 'dark';

/** Dark/light theme. The saved choice is applied early by a script in index.html. */
export default function useTheme() {
  const theme = useSyncExternalStore(subscribe, current, prerendered);

  const toggle = useCallback(() => {
    const next = current() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META_COLORS[next]);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable (private mode): theme still works for this visit */
    }
    listeners.forEach((fn) => fn());
  }, []);

  return { theme, toggle };
}
