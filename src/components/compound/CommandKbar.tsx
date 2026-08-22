import React, { useState, useEffect } from 'react';
import { Search, Command } from 'lucide-react';
import { Dialog } from '../ui/Dialog';

export interface CommandItem {
  id: string;
  label: string;
  category: string;
  icon?: React.ReactNode;
  action: () => void;
}

export interface CommandKbarProps {
  items: CommandItem[];
}

export const CommandKbar: React.FC<CommandKbarProps> = ({ items }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredItems = items.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="plt-kbar-trigger inline-flex items-center gap-2 px-3 py-1.5 text-xs text-slate-500 dark:text-slate-400 bg-[var(--plt-card)] border border-[var(--plt-border)] rounded-[var(--plt-radius)] hover:border-[var(--plt-primary)] transition-all cursor-pointer select-none"
      >
        <Search size={14} />
        <span>Quick action or search...</span>
        <kbd className="ml-auto inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono bg-[var(--plt-muted)] border border-[var(--plt-border)] rounded">
          <Command size={10} /> K
        </kbd>
      </button>

      <Dialog isOpen={isOpen} onClose={() => setIsOpen(false)} maxWidth="lg">
        <div className="flex flex-col gap-4">
          <div className="relative flex items-center border-b border-[var(--plt-border)] pb-3">
            <Search size={18} className="text-slate-400 mr-3" />
            <input
              type="text"
              placeholder="Type a command or search..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent text-sm focus:outline-none text-[var(--plt-fg)]"
              autoFocus
            />
          </div>

          <div className="max-h-60 overflow-y-auto flex flex-col gap-1">
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    item.action();
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-[calc(var(--plt-radius)/2)] hover:bg-[var(--plt-muted)] transition-colors text-left text-xs text-[var(--plt-fg)]"
                >
                  <div className="flex items-center gap-2.5">
                    {item.icon}
                    <span className="font-medium">{item.label}</span>
                  </div>
                  <span className="text-[10px] uppercase tracking-wider font-mono px-1.5 py-0.5 bg-[var(--plt-muted)] border border-[var(--plt-border)] rounded text-slate-400">
                    {item.category}
                  </span>
                </button>
              ))
            ) : (
              <p className="text-xs text-slate-500 py-4 text-center">No commands match your query.</p>
            )}
          </div>
        </div>
      </Dialog>
    </>
  );
};
