import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Avatar } from '../ui/Avatar';
import { Plus, ArrowRight, ArrowLeft } from 'lucide-react';

export interface KanbanTask {
  id: string;
  title: string;
  category: string;
  assignee: string;
  columnId: 'todo' | 'in-progress' | 'done';
}

export const KanbanBoard: React.FC = () => {
  const [tasks, setTasks] = useState<KanbanTask[]>([
    { id: '1', title: 'Implement Fiber OLT API Integration', category: 'NMS/OSS', assignee: 'DR', columnId: 'todo' },
    { id: '2', title: 'Billing Invoicing Auto-Sync', category: 'Finance', assignee: 'SJ', columnId: 'in-progress' },
    { id: '3', title: 'Setup OmniChannel WhatsApp Webhook', category: 'Support', assignee: 'MC', columnId: 'done' },
  ]);

  const moveTask = (id: string, targetCol: 'todo' | 'in-progress' | 'done') => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, columnId: targetCol } : t))
    );
  };

  const columns: { id: 'todo' | 'in-progress' | 'done'; title: string; badgeVariant: 'default' | 'warning' | 'success' }[] = [
    { id: 'todo', title: 'To Do', badgeVariant: 'default' },
    { id: 'in-progress', title: 'In Progress', badgeVariant: 'warning' },
    { id: 'done', title: 'Done', badgeVariant: 'success' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
      {columns.map((col) => {
        const colTasks = tasks.filter((t) => t.columnId === col.id);
        return (
          <div key={col.id} className="flex flex-col gap-3 p-3 bg-[var(--plt-card)] border border-[var(--plt-border)] rounded-[var(--plt-radius)]">
            <div className="flex items-center justify-between border-b border-[var(--plt-border)] pb-2">
              <div className="flex items-center gap-2">
                <Badge variant={col.badgeVariant}>{col.title}</Badge>
                <span className="text-xs font-bold text-slate-400">({colTasks.length})</span>
              </div>
              <Button size="icon" variant="ghost" className="h-6 w-6"><Plus size={14} /></Button>
            </div>

            <div className="flex flex-col gap-2.5 min-h-[180px]">
              {colTasks.map((task) => (
                <Card key={task.id} padding="sm" className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase text-slate-400">{task.category}</span>
                    <Avatar fallback={task.assignee} size="sm" />
                  </div>
                  <p className="font-bold text-xs text-[var(--plt-fg)]">{task.title}</p>
                  <div className="flex items-center justify-end gap-1 pt-2 border-t border-[var(--plt-border)]">
                    {col.id !== 'todo' && (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-6 px-1.5"
                        onClick={() => moveTask(task.id, col.id === 'done' ? 'in-progress' : 'todo')}
                      >
                        <ArrowLeft size={12} />
                      </Button>
                    )}
                    {col.id !== 'done' && (
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-6 px-1.5"
                        onClick={() => moveTask(task.id, col.id === 'todo' ? 'in-progress' : 'done')}
                      >
                        <ArrowRight size={12} />
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};
