import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../ui/Table';
import { Package, AlertTriangle } from 'lucide-react';

export const InventoryBlock: React.FC = () => {
  const stock = [
    { sku: 'FIB-SPL-008', item: '8-Way Optical Fiber Splitter', qty: 1240, location: 'Warehouse A-2', status: 'In Stock' },
    { sku: 'ONT-HG6245D', item: 'Dual-Band GPON ONT Router', qty: 42, location: 'Warehouse B-1', status: 'Low Stock' },
    { sku: 'CBL-ADSS-12C', item: '12-Core Outdoor ADSS Cable 1km', qty: 18, location: 'Warehouse C-4', status: 'Critical' },
  ];

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-[var(--plt-fg)]">Inventory & Logistics Center</h2>
          <p className="text-xs text-slate-500">Warehouse stock tracking & reorder triggers</p>
        </div>
        <Badge variant="warning"><AlertTriangle size={12} className="mr-1" /> 2 Reorders Required</Badge>
      </div>

      <Card padding="none">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>SKU Code</TableHead>
              <TableHead>Item Description</TableHead>
              <TableHead>Stock Level</TableHead>
              <TableHead>Storage Location</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {stock.map((s) => (
              <TableRow key={s.sku}>
                <TableCell className="font-mono font-bold">{s.sku}</TableCell>
                <TableCell className="flex items-center gap-2">
                  <Package size={14} className="text-slate-400 shrink-0" />
                  <span>{s.item}</span>
                </TableCell>
                <TableCell className="font-bold">{s.qty} units</TableCell>
                <TableCell className="text-xs text-slate-400">{s.location}</TableCell>
                <TableCell>
                  <Badge variant={s.status === 'In Stock' ? 'success' : s.status === 'Low Stock' ? 'warning' : 'error'}>
                    {s.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
};
