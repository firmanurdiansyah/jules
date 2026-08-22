import React, { useEffect } from 'react';
import { clsx } from 'clsx';
import { X } from 'lucide-react';

export interface DialogProps {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Dialog: React.FC<DialogProps> = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  maxWidth = 'md',
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const maxWidths = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  };

  return (
    <div className="plt-dialog-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div
        className={clsx(
          'plt-dialog-container w-full bg-[var(--plt-card)] text-[var(--plt-card-fg)] rounded-[var(--plt-radius)] border border-[var(--plt-border)] shadow-2xl overflow-hidden flex flex-col transform transition-all duration-200 scale-100',
          maxWidths[maxWidth]
        )}
      >
        <div className="plt-dialog-header flex items-start justify-between p-5 border-b border-[var(--plt-border)]">
          <div>
            {title && <h3 className="text-lg font-bold text-[var(--plt-fg)]">{title}</h3>}
            {description && <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{description}</p>}
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-[var(--plt-fg)] hover:bg-[var(--plt-muted)] transition-colors"
          >
            <X size={18} />
          </button>
        </div>
        <div className="plt-dialog-body p-5 overflow-y-auto text-sm">{children}</div>
        {footer && (
          <div className="plt-dialog-footer flex items-center justify-end gap-3 p-4 bg-[var(--plt-muted)]/40 border-t border-[var(--plt-border)]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};
