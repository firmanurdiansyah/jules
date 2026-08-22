import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { StatsCard } from '../compound/StatsCard';
import { Users, Briefcase, DollarSign, UserCheck } from 'lucide-react';

export const ERPBlock: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-[var(--plt-fg)]">ERP & Human Resources Suite</h2>
          <p className="text-xs text-slate-500">Enterprise workforce, attendance & payroll operations</p>
        </div>
        <Button size="sm" variant="primary">Generate Payroll</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Total Employees" value="482" change="+12" icon={<Users size={18} />} />
        <StatsCard title="Monthly Payroll" value="$642,000" change="+4.2%" icon={<DollarSign size={18} />} />
        <StatsCard title="Present Today" value="96.4%" change="+1.2%" icon={<UserCheck size={18} />} />
        <StatsCard title="Open Requisitions" value="18 Jobs" change="+3" icon={<Briefcase size={18} />} />
      </div>

      <Card padding="md">
        <h4 className="font-bold text-sm text-[var(--plt-fg)] mb-3">Department Headcount Distribution</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="p-3 rounded-[var(--plt-radius)] bg-[var(--plt-muted)]">
            <p className="text-xs font-bold text-slate-400 uppercase">Engineering</p>
            <p className="text-xl font-black text-[var(--plt-fg)] mt-1">184</p>
          </div>
          <div className="p-3 rounded-[var(--plt-radius)] bg-[var(--plt-muted)]">
            <p className="text-xs font-bold text-slate-400 uppercase">Product & Design</p>
            <p className="text-xl font-black text-[var(--plt-fg)] mt-1">62</p>
          </div>
          <div className="p-3 rounded-[var(--plt-radius)] bg-[var(--plt-muted)]">
            <p className="text-xs font-bold text-slate-400 uppercase">Sales & Marketing</p>
            <p className="text-xl font-black text-[var(--plt-fg)] mt-1">140</p>
          </div>
          <div className="p-3 rounded-[var(--plt-radius)] bg-[var(--plt-muted)]">
            <p className="text-xs font-bold text-slate-400 uppercase">Operations</p>
            <p className="text-xl font-black text-[var(--plt-fg)] mt-1">96</p>
          </div>
        </div>
      </Card>
    </div>
  );
};
