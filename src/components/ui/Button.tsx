import React from 'react';
import { clsx } from 'clsx';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'terminal';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'plt-btn inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] select-none';

    const variants = {
      primary:
        'bg-[var(--plt-primary)] text-[var(--plt-primary-fg)] shadow-sm hover:opacity-90 focus-visible:ring-[var(--plt-ring)]',
      secondary:
        'bg-[var(--plt-muted)] text-[var(--plt-fg)] hover:bg-slate-200 dark:hover:bg-slate-700 border border-[var(--plt-border)]',
      outline:
        'border-2 border-[var(--plt-border)] bg-transparent hover:bg-[var(--plt-muted)] text-[var(--plt-fg)]',
      ghost:
        'bg-transparent hover:bg-[var(--plt-muted)] text-[var(--plt-fg)]',
      danger:
        'bg-rose-600 text-white shadow-sm hover:bg-rose-700 focus-visible:ring-rose-500',
      terminal:
        'border border-[#00ffc2] text-[#00ffc2] bg-[#00ffc2]/10 hover:bg-[#00ffc2]/20 shadow-[0_0_12px_rgba(0,255,194,0.3)] font-mono tracking-wider uppercase',
    };

    const sizes = {
      sm: 'h-8 px-3 text-xs rounded-[var(--plt-radius)] gap-1.5',
      md: 'h-10 px-4 text-sm rounded-[var(--plt-radius)] gap-2',
      lg: 'h-12 px-6 text-base rounded-[var(--plt-radius)] gap-2.5',
      icon: 'h-10 w-10 p-0 rounded-[var(--plt-radius)]',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={clsx(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading ? (
          <svg className="animate-spin h-4 w-4 text-current" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        ) : leftIcon ? (
          <span className="inline-flex shrink-0">{leftIcon}</span>
        ) : null}
        {children}
        {!isLoading && rightIcon ? <span className="inline-flex shrink-0">{rightIcon}</span> : null}
      </button>
    );
  }
);
Button.displayName = 'Button';
