import React from 'react';
import { clsx } from 'clsx';
import { AlertCircle, CheckCircle2, Info, AlertTriangle } from 'lucide-react';

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'info' | 'success' | 'warning' | 'error';
  title?: string;
}

export const Alert: React.FC<AlertProps> = ({
  children,
  variant = 'info',
  title,
  className,
  ...props
}) => {
  const icons = {
    info: <Info size={18} className="text-blue-500 shrink-0" />,
    success: <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />,
    warning: <AlertTriangle size={18} className="text-amber-500 shrink-0" />,
    error: <AlertCircle size={18} className="text-rose-500 shrink-0" />,
  };

  const variants = {
    info: 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-200',
    success: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200',
    warning: 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200',
    error: 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200',
  };

  return (
    <div
      className={clsx(
        'plt-alert flex gap-3 p-4 rounded-[var(--plt-radius)] border text-xs leading-relaxed',
        variants[variant],
        className
      )}
      {...props}
    >
      {icons[variant]}
      <div className="flex flex-col gap-0.5">
        {title && <h5 className="font-bold tracking-tight">{title}</h5>}
        <div>{children}</div>
      </div>
    </div>
  );
};
