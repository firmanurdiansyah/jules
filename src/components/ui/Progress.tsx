import React from 'react';
import { clsx } from 'clsx';

export interface ProgressProps {
  value: number; // 0 to 100
  max?: number;
  label?: string;
  showValue?: boolean;
  variant?: 'default' | 'neon' | 'success' | 'warning' | 'danger';
  className?: string;
}

export const Progress: React.FC<ProgressProps> = ({
  value,
  max = 100,
  label,
  showValue = false,
  variant = 'default',
  className,
}) => {
  const percentage = Math.min(Math.max(0, (value / max) * 100), 100);

  const barVariants = {
    default: 'bg-[var(--plt-primary)]',
    neon: 'bg-[#00ffc2] shadow-[0_0_10px_rgba(0,255,194,0.8)]',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    danger: 'bg-rose-500',
  };

  return (
    <div className={clsx('plt-progress-wrapper flex flex-col gap-1.5 w-full', className)}>
      {(label || showValue) && (
        <div className="flex justify-between items-center text-xs font-semibold text-[var(--plt-fg)]/80 uppercase tracking-wider">
          {label && <span>{label}</span>}
          {showValue && <span>{Math.round(percentage)}%</span>}
        </div>
      )}
      <div className="w-full h-2 rounded-full bg-[var(--plt-muted)] overflow-hidden border border-[var(--plt-border)]">
        <div
          className={clsx('h-full transition-all duration-300 ease-out', barVariants[variant])}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
