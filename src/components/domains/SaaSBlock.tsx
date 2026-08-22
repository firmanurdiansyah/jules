import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { StatsCard } from '../compound/StatsCard';
import { AreaChart } from '../charts/AreaChart';
import { Users, CreditCard, Activity, TrendingUp } from 'lucide-react';

export const SaaSBlock: React.FC = () => {
  const chartData = [
    { name: 'Jan', arr: 42000, mrr: 12000 },
    { name: 'Feb', arr: 48000, mrr: 14500 },
    { name: 'Mar', arr: 55000, mrr: 17200 },
    { name: 'Apr', arr: 61000, mrr: 19800 },
    { name: 'May', arr: 73000, mrr: 23400 },
    { name: 'Jun', arr: 89000, mrr: 28900 },
  ];

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-[var(--plt-fg)]">SaaS Performance Command Center</h2>
          <p className="text-xs text-slate-500">Real-time subscription metrics & growth trajectory</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="neon">Live Sync</Badge>
          <Button size="sm" variant="primary">Export Report</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Annual Recurring Revenue" value="$89,400" change="+18.4%" icon={<TrendingUp size={18} />} />
        <StatsCard title="Monthly Recurring Revenue" value="$28,900" change="+12.1%" icon={<CreditCard size={18} />} />
        <StatsCard title="Active Subscribers" value="3,420" change="+8.6%" icon={<Users size={18} />} />
        <StatsCard title="System Churn Rate" value="1.2%" change="-0.4%" isPositive={true} icon={<Activity size={18} />} />
      </div>

      <Card padding="lg">
        <CardHeader>
          <CardTitle>MRR vs ARR Growth Velocity</CardTitle>
          <CardDescription>Visualizing revenue progression over H1 2026</CardDescription>
        </CardHeader>
        <CardContent>
          <AreaChart
            data={chartData}
            dataKeys={[
              { key: 'arr', color: '#2563eb' },
              { key: 'mrr', color: '#00ffc2' },
            ]}
          />
        </CardContent>
      </Card>
    </div>
  );
};
