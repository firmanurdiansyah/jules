import React from 'react';
import { clsx } from 'clsx';

export interface TypographyProps extends React.HTMLAttributes<HTMLHeadingElement | HTMLParagraphElement | HTMLSpanElement> {
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'body-lg' | 'body' | 'body-sm' | 'caption' | 'code';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  as?: React.ElementType;
}

export const Typography: React.FC<TypographyProps> = ({
  children,
  variant = 'body',
  weight = 'normal',
  as,
  className,
  ...props
}) => {
  const getComponent = (): React.ElementType => {
    if (as) return as;
    switch (variant) {
      case 'h1': return 'h1';
      case 'h2': return 'h2';
      case 'h3': return 'h3';
      case 'h4': return 'h4';
      case 'code': return 'code';
      default: return 'p';
    }
  };

  const Component = getComponent();

  const variantStyles = {
    h1: 'plt-h1 text-3xl md:text-5xl font-extrabold tracking-tight leading-tight',
    h2: 'plt-h2 text-2xl md:text-3xl font-bold tracking-tight leading-snug',
    h3: 'plt-h3 text-xl md:text-2xl font-semibold tracking-normal leading-snug',
    h4: 'plt-h4 text-lg font-semibold leading-normal',
    'body-lg': 'plt-body-lg text-lg leading-relaxed',
    body: 'plt-body-md text-base leading-relaxed',
    'body-sm': 'plt-body-sm text-sm leading-normal',
    caption: 'plt-caption text-xs text-slate-500 dark:text-slate-400 font-mono tracking-wide uppercase',
    code: 'plt-code font-mono text-sm px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 border border-slate-200 dark:border-slate-700',
  };

  const weightStyles = {
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
  };

  return (
    <Component
      className={clsx(variantStyles[variant], weightStyles[weight], className)}
      {...props}
    >
      {children}
    </Component>
  );
};
