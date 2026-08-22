import React, { useId } from 'react';
import { clsx } from 'clsx';
import { Check } from 'lucide-react';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className, checked, id, ...props }, ref) => {
    const generatedId = useId();
    const checkboxId = id || generatedId;

    return (
      <label htmlFor={checkboxId} className="plt-checkbox inline-flex items-center gap-2.5 cursor-pointer select-none">
        <div className="relative flex items-center justify-center">
          <input
            type="checkbox"
            id={checkboxId}
            ref={ref}
            checked={checked}
            className="peer sr-only"
            {...props}
          />
          <div
            className={clsx(
              'w-5 h-5 rounded-[calc(var(--plt-radius)/2)] border-2 border-[var(--plt-border)] bg-[var(--plt-card)] transition-all peer-checked:bg-[var(--plt-primary)] peer-checked:border-[var(--plt-primary)] peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--plt-ring)]',
              className
            )}
          />
          <Check size={14} className="absolute text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" />
        </div>
        {label && <span className="text-sm font-medium text-[var(--plt-fg)]">{label}</span>}
      </label>
    );
  }
);
Checkbox.displayName = 'Checkbox';
