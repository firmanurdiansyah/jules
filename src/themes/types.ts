export type ThemeMode = 'saas' | 'terminal' | 'swiss';
export type ColorScheme = 'light' | 'dark' | 'system';

export interface ThemeConfig {
  id: ThemeMode;
  name: string;
  description: string;
  fontSans: string;
  fontMono: string;
  borderRadius: string;
  scanlineEffect?: boolean;
}

export const THEME_CONFIGS: Record<ThemeMode, ThemeConfig> = {
  saas: {
    id: 'saas',
    name: 'SaaS Modern Professionals',
    description: 'Clean, subtle shadows, rounded borders, high readability for enterprise dashboards.',
    fontSans: 'Inter, system-ui, sans-serif',
    fontMono: 'JetBrains Mono, monospace',
    borderRadius: '0.5rem',
  },
  terminal: {
    id: 'terminal',
    name: 'Terminal Hacker Cyberpunk Neon',
    description: 'Dark obsidian canvas, soft neon cyan & violet glow, scanlines, monospaced tech density.',
    fontSans: 'Geist, system-ui, sans-serif',
    fontMono: 'JetBrains Mono, monospace',
    borderRadius: '0.25rem',
    scanlineEffect: true,
  },
  swiss: {
    id: 'swiss',
    name: 'Modern Swiss Minimalist',
    description: 'High architectural contrast, strict grid line dividers, zero radius brutalist precision.',
    fontSans: 'Inter, system-ui, sans-serif',
    fontMono: 'JetBrains Mono, monospace',
    borderRadius: '0px',
  },
};
