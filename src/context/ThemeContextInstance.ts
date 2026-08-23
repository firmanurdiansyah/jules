import { createContext } from 'react';
import { ColorScheme, ThemeConfig, ThemeMode } from '../themes/types';

export interface ThemeContextType {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  colorScheme: ColorScheme;
  setColorScheme: (scheme: ColorScheme) => void;
  activeThemeConfig: ThemeConfig;
  isDark: boolean;
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
