import React from 'react';
import { clsx } from 'clsx';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'success' | 'warning' | 'error' | 'neon';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  className,
  ...props
}) => {
  const base = 'plt-badge inline-flex items-center font-semibold transition-colors uppercase tracking-wider select-none';
  const variants = {
    default: 'bg-[var(--plt-primary)] text-[var(--plt-primary-fg)]',
    secondary: 'bg-[var(--plt-muted)] text-[var(--plt-muted-fg)] border border-[var(--plt-border)]',
    outline: 'border border-[var(--plt-border)] text-[var(--plt-fg)]',
    success: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30',
    warning: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30',
    error: 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/30',
    neon: 'bg-[#00ffc2]/10 text-[#00ffc2] border border-[#00ffc2]/40 shadow-[0_0_8px_rgba(0,255,194,0.3)] font-mono',
  };

  const sizes = {
    sm: 'text-[10px] px-2 py-0.5 rounded-full',
    md: 'text-xs px-2.5 py-1 rounded-[var(--plt-radius)]',
  };

  return (
    <span className={clsx(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </span>
  );
};
