import { renderHook, act } from '@testing-library/react';
import React from 'react';
import { describe, it, expect } from 'vitest';
import { ThemeProvider } from '../../context/ThemeContext';
import { useTheme } from '../../context/useThemeHook';

describe('Theme System', () => {
  it('provides default theme and allows switching themes', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ThemeProvider initialTheme="saas">{children}</ThemeProvider>
    );

    const { result } = renderHook(() => useTheme(), { wrapper });

    expect(result.current.theme).toBe('saas');
    expect(result.current.activeThemeConfig.name).toBe('SaaS Modern Professionals');

    act(() => {
      result.current.setTheme('terminal');
    });

    expect(result.current.theme).toBe('terminal');
    expect(result.current.activeThemeConfig.name).toBe('Terminal Hacker Cyberpunk Neon');
  });
});
