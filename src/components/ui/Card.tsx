import React from 'react';
import { clsx } from 'clsx';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'neon' | 'swiss';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ children, variant = 'default', padding = 'md', className, ...props }, ref) => {
    const base = 'plt-card bg-[var(--plt-card)] text-[var(--plt-card-fg)] rounded-[var(--plt-radius)] border transition-all duration-200 overflow-hidden';

    const variants = {
      default: 'border-[var(--plt-border)] shadow-sm hover:shadow-md',
      glass: 'bg-[var(--plt-card)]/70 backdrop-blur-md border-[var(--plt-border)] shadow-lg',
      neon: 'bg-[#0d1322] border-[#00ffc2]/30 shadow-[0_0_15px_rgba(0,255,194,0.15)] text-[#e2e8f0]',
      swiss: 'bg-white text-black border-2 border-black rounded-none shadow-none',
    };

    const paddings = {
      none: 'p-0',
      sm: 'p-3',
      md: 'p-5',
      lg: 'p-8',
    };

    return (
      <div ref={ref} className={clsx(base, variants[variant], paddings[padding], className)} {...props}>
        {children}
      </div>
    );
  }
);
Card.displayName = 'Card';

export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, className, ...props }) => (
  <div className={clsx('plt-card-header flex flex-col gap-1 mb-4', className)} {...props}>
    {children}
  </div>
);

export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({ children, className, ...props }) => (
  <h3 className={clsx('plt-card-title text-lg font-bold tracking-tight text-[var(--plt-fg)]', className)} {...props}>
    {children}
  </h3>
);

export const CardDescription: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({ children, className, ...props }) => (
  <p className={clsx('plt-card-desc text-xs text-slate-500 dark:text-slate-400', className)} {...props}>
    {children}
  </p>
);

export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, className, ...props }) => (
  <div className={clsx('plt-card-content', className)} {...props}>
    {children}
  </div>
);

export const CardFooter: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, className, ...props }) => (
  <div className={clsx('plt-card-footer flex items-center justify-between mt-5 pt-3 border-t border-[var(--plt-border)]', className)} {...props}>
    {children}
  </div>
);
