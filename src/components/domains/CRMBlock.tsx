import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';
import { Button } from '../ui/Button';
import { Plus, Mail, Phone } from 'lucide-react';

export const CRMBlock: React.FC = () => {
  const deals = [
    { name: 'Acme Corp Upgrade', stage: 'Qualified', value: '$45,000', contact: 'Sarah Jenkins', avatar: 'SJ' },
    { name: 'TechStart Enterprise', stage: 'Proposal', value: '$120,000', contact: 'Michael Chen', avatar: 'MC' },
    { name: 'Global Logistics ERP', stage: 'Negotiation', value: '$85,000', contact: 'David Ross', avatar: 'DR' },
  ];

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-[var(--plt-fg)]">CRM Sales Pipeline</h2>
          <p className="text-xs text-slate-500">Track high-value lead conversions and accounts</p>
        </div>
        <Button size="sm" variant="primary" leftIcon={<Plus size={16} />}>New Opportunity</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {deals.map((deal, idx) => (
          <Card key={idx} padding="md" className="flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between">
              <Badge variant={idx === 1 ? 'warning' : 'success'}>{deal.stage}</Badge>
              <span className="text-base font-extrabold text-[var(--plt-fg)]">{deal.value}</span>
            </div>
            <div>
              <h4 className="font-bold text-sm text-[var(--plt-fg)]">{deal.name}</h4>
              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[var(--plt-border)]">
                <Avatar fallback={deal.avatar} size="sm" status="online" />
                <span className="text-xs font-semibold text-[var(--plt-fg)]">{deal.contact}</span>
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <Button size="sm" variant="outline" className="w-full" leftIcon={<Mail size={14} />}>Email</Button>
              <Button size="sm" variant="ghost" className="w-full" leftIcon={<Phone size={14} />}>Call</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
