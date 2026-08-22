import React from 'react';
import { clsx } from 'clsx';

export const Table = React.forwardRef<HTMLTableElement, React.TableHTMLAttributes<HTMLTableElement>>(
  ({ className, ...props }, ref) => (
    <div className="w-full overflow-x-auto rounded-[var(--plt-radius)] border border-[var(--plt-border)]">
      <table ref={ref} className={clsx('plt-table w-full text-left text-xs border-collapse', className)} {...props} />
    </div>
  )
);
Table.displayName = 'Table';

export const TableHeader: React.FC<React.HTMLAttributes<HTMLTableSectionElement>> = ({ className, ...props }) => (
  <thead className={clsx('bg-[var(--plt-muted)] text-[var(--plt-fg)] font-bold uppercase tracking-wider border-b border-[var(--plt-border)]', className)} {...props} />
);

export const TableBody: React.FC<React.HTMLAttributes<HTMLTableSectionElement>> = ({ className, ...props }) => (
  <tbody className={clsx('divide-y divide-[var(--plt-border)] bg-[var(--plt-card)] text-[var(--plt-fg)]', className)} {...props} />
);

export const TableRow: React.FC<React.HTMLAttributes<HTMLTableRowElement>> = ({ className, ...props }) => (
  <tr className={clsx('hover:bg-[var(--plt-muted)]/50 transition-colors', className)} {...props} />
);

export const TableHead: React.FC<React.ThHTMLAttributes<HTMLTableCellElement>> = ({ className, ...props }) => (
  <th className={clsx('p-3 font-bold text-slate-600 dark:text-slate-300', className)} {...props} />
);

export const TableCell: React.FC<React.TdHTMLAttributes<HTMLTableCellElement>> = ({ className, ...props }) => (
  <td className={clsx('p-3 align-middle', className)} {...props} />
);
