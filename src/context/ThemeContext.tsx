import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  createShadows,
  darkColors,
  lightColors,
  type ThemeColors,
} from '../constants/theme';
import { loadThemePreference, saveThemePreference } from '../services/storage';

export type ThemeMode = 'light' | 'dark';

interface ThemeContextValue {
  colors: ThemeColors;
  isDark: boolean;
  mode: ThemeMode;
  toggleTheme: () => void;
  shadows: ReturnType<typeof createShadows>;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('light');

  useEffect(() => {
    let mounted = true;

    async function hydrate() {
      const stored = await loadThemePreference();
      if (mounted && stored) {
        setMode(stored);
      }
    }

    hydrate();

    return () => {
      mounted = false;
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setMode((current) => {
      const next = current === 'light' ? 'dark' : 'light';
      void saveThemePreference(next);
      return next;
    });
  }, []);

  const value = useMemo(() => {
    const isDark = mode === 'dark';
    const colors = isDark ? darkColors : lightColors;

    return {
      colors,
      isDark,
      mode,
      toggleTheme,
      shadows: createShadows(colors),
    };
  }, [mode, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
