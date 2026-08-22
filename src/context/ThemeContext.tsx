import React, { useEffect, useState } from 'react';
import { ColorScheme, THEME_CONFIGS, ThemeMode } from '../themes/types';
import { ThemeContext } from './ThemeContextInstance';

export const ThemeProvider: React.FC<{ children: React.ReactNode; initialTheme?: ThemeMode }> = ({
  children,
  initialTheme = 'saas',
}) => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('plt-theme') as ThemeMode;
    return saved && THEME_CONFIGS[saved] ? saved : initialTheme;
  });

  const [colorScheme, setColorScheme] = useState<ColorScheme>(() => {
    const saved = localStorage.getItem('plt-colorscheme') as ColorScheme;
    return saved || 'system';
  });

  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    localStorage.setItem('plt-theme', theme);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyColorScheme = () => {
      const dark = colorScheme === 'dark' || (colorScheme === 'system' && mediaQuery.matches);
      setIsDark(dark);
      if (dark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    };

    applyColorScheme();
    localStorage.setItem('plt-colorscheme', colorScheme);

    const handleChange = () => {
      if (colorScheme === 'system') {
        applyColorScheme();
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [colorScheme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        colorScheme,
        setColorScheme,
        activeThemeConfig: THEME_CONFIGS[theme],
        isDark,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
