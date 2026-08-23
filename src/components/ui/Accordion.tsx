import React, { useState } from 'react';
import { clsx } from 'clsx';
import { ChevronDown } from 'lucide-react';

export interface AccordionItemData {
  id: string;
  title: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
}

export interface AccordionProps {
  items: AccordionItemData[];
  allowMultiple?: boolean;
  defaultExpandedIds?: string[];
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  allowMultiple = false,
  defaultExpandedIds = [],
  className,
}) => {
  const [expandedIds, setExpandedIds] = useState<string[]>(defaultExpandedIds);

  const toggleItem = (id: string) => {
    if (allowMultiple) {
      setExpandedIds((prev) =>
        prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
      );
    } else {
      setExpandedIds((prev) => (prev.includes(id) ? [] : [id]));
    }
  };

  return (
    <div className={clsx('plt-accordion divide-y divide-[var(--plt-border)] border border-[var(--plt-border)] rounded-[var(--plt-radius)] overflow-hidden bg-[var(--plt-card)]', className)}>
      {items.map((item) => {
        const isExpanded = expandedIds.includes(item.id);
        return (
          <div key={item.id} className="plt-accordion-item">
            <button
              type="button"
              disabled={item.disabled}
              onClick={() => toggleItem(item.id)}
              className={clsx(
                'plt-accordion-trigger w-full flex items-center justify-between p-4 text-left font-medium text-sm text-[var(--plt-fg)] hover:bg-[var(--plt-muted)] transition-colors focus:outline-none focus:bg-[var(--plt-muted)]',
                item.disabled && 'opacity-50 cursor-not-allowed'
              )}
            >
              <span>{item.title}</span>
              <ChevronDown
                size={18}
                className={clsx('transform transition-transform duration-200 text-slate-400', isExpanded && 'rotate-180')}
              />
            </button>
            {isExpanded && (
              <div className="plt-accordion-content p-4 pt-0 text-sm text-slate-600 dark:text-slate-300 border-t border-[var(--plt-border)]/50 bg-[var(--plt-muted)]/30 animate-fadeIn">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
