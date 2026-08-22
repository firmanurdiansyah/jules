import React, { useState } from 'react';
import { clsx } from 'clsx';

export interface TabItem {
  id: string;
  label: React.ReactNode;
  content: React.ReactNode;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  defaultActiveId?: string;
  onChange?: (id: string) => void;
  variant?: 'pills' | 'underline' | 'segmented';
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  items,
  defaultActiveId,
  onChange,
  variant = 'underline',
  className,
}) => {
  const [activeId, setActiveId] = useState<string>(
    defaultActiveId || items[0]?.id || ''
  );

  const handleTabChange = (id: string) => {
    setActiveId(id);
    if (onChange) onChange(id);
  };

  const activeTab = items.find((i) => i.id === activeId);

  return (
    <div className={clsx('plt-tabs flex flex-col gap-4 w-full', className)}>
      <div
        className={clsx(
          'flex gap-2 border-b border-[var(--plt-border)] overflow-x-auto no-scrollbar',
          variant === 'segmented' && 'p-1 bg-[var(--plt-muted)] rounded-[var(--plt-radius)] border-none'
        )}
      >
        {items.map((tab) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={clsx(
                'plt-tab-btn inline-flex items-center gap-2 px-4 py-2 text-xs font-bold transition-all whitespace-nowrap cursor-pointer select-none',
                variant === 'underline' &&
                  (isActive
                    ? 'border-b-2 border-[var(--plt-primary)] text-[var(--plt-primary)]'
                    : 'text-slate-500 hover:text-[var(--plt-fg)]'),
                variant === 'pills' &&
                  (isActive
                    ? 'bg-[var(--plt-primary)] text-[var(--plt-primary-fg)] rounded-[var(--plt-radius)]'
                    : 'text-slate-500 hover:bg-[var(--plt-muted)] rounded-[var(--plt-radius)]'),
                variant === 'segmented' &&
                  (isActive
                    ? 'bg-[var(--plt-card)] text-[var(--plt-fg)] rounded-[calc(var(--plt-radius)-2px)] shadow-xs'
                    : 'text-slate-500 hover:text-[var(--plt-fg)]')
              )}
            >
              {tab.icon && <span className="shrink-0">{tab.icon}</span>}
              <span>{tab.label}</span>
              {tab.badge && <span className="shrink-0">{tab.badge}</span>}
            </button>
          );
        })}
      </div>
      <div className="plt-tab-content">{activeTab?.content}</div>
    </div>
  );
};
