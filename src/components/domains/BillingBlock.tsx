import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../ui/Table';
import { Download, CreditCard, Send } from 'lucide-react';

export const BillingBlock: React.FC = () => {
  const invoices = [
    { id: 'INV-2026-001', client: 'Nexus Tech Solutions', amount: '$4,250.00', status: 'Paid', date: '2026-02-15' },
    { id: 'INV-2026-002', client: 'Aetheria Labs Inc', amount: '$8,900.00', status: 'Pending', date: '2026-02-18' },
    { id: 'INV-2026-003', client: 'Vanguard Cybernetics', amount: '$12,400.00', status: 'Overdue', date: '2026-01-28' },
  ];

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-[var(--plt-fg)]">Billing & Invoice Studio</h2>
          <p className="text-xs text-slate-500">Automated recurring billing and payment audit</p>
        </div>
        <Button size="sm" variant="primary" leftIcon={<CreditCard size={16} />}>Configure Payment Gateway</Button>
      </div>

      <Card padding="none">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice ID</TableHead>
              <TableHead>Client Account</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((inv) => (
              <TableRow key={inv.id}>
                <TableCell className="font-mono font-bold">{inv.id}</TableCell>
                <TableCell>{inv.client}</TableCell>
                <TableCell className="font-bold">{inv.amount}</TableCell>
                <TableCell>
                  <Badge variant={inv.status === 'Paid' ? 'success' : inv.status === 'Pending' ? 'warning' : 'error'}>
                    {inv.status}
                  </Badge>
                </TableCell>
                <TableCell className="font-mono text-xs">{inv.date}</TableCell>
                <TableCell className="text-right flex items-center justify-end gap-1">
                  <Button size="sm" variant="ghost" leftIcon={<Download size={14} />}>PDF</Button>
                  <Button size="sm" variant="ghost" leftIcon={<Send size={14} />}>Send</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
};
