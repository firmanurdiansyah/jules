import React from 'react';
import { Card } from '../ui/Card';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export interface StatsCardProps {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  icon?: React.ReactNode;
  subtitle?: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  change,
  isPositive = true,
  icon,
  subtitle,
}) => {
  return (
    <Card padding="md" className="flex flex-col justify-between gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {title}
        </span>
        {icon && <div className="p-2 rounded-full bg-[var(--plt-muted)] text-[var(--plt-fg)]">{icon}</div>}
      </div>
      <div>
        <h4 className="text-2xl font-extrabold tracking-tight text-[var(--plt-fg)]">{value}</h4>
        {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
      </div>
      {change && (
        <div className="flex items-center gap-1 text-xs font-semibold">
          {isPositive ? (
            <span className="inline-flex items-center text-emerald-500">
              <ArrowUpRight size={14} /> {change}
            </span>
          ) : (
            <span className="inline-flex items-center text-rose-500">
              <ArrowDownRight size={14} /> {change}
            </span>
          )}
          <span className="text-slate-400 font-normal">vs last month</span>
        </div>
      )}
    </Card>
  );
};
