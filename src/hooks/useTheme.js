import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'y999-theme';
const META_COLORS = { dark: '#050907', light: '#f5f8f4' };

const current = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

/** Dark/light theme. The saved choice is applied early by a script in index.html. */
export default function useTheme() {
  const [theme, setTheme] = useState(current);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META_COLORS[theme]);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* storage unavailable (private mode): theme still works for this visit */
    }
  }, [theme]);

  const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), []);
  return { theme, toggle };
}
