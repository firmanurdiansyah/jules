import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Folder, FileText, Image, UploadCloud } from 'lucide-react';

export const CloudFilesBlock: React.FC = () => {
  const files = [
    { name: 'System_Architecture_2026.pdf', size: '14.2 MB', updated: '2 hours ago', icon: <FileText size={18} className="text-blue-500" /> },
    { name: 'NOC_Topology_Diagram.png', size: '4.8 MB', updated: 'Yesterday', icon: <Image size={18} className="text-emerald-500" /> },
    { name: 'Fiber_Splicing_Standards/', size: '128 Items', updated: '3 days ago', icon: <Folder size={18} className="text-amber-500" /> },
  ];

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-[var(--plt-fg)]">Cloud Files & Asset Repository</h2>
          <p className="text-xs text-slate-500">Secure object storage and document versioning</p>
        </div>
        <Button size="sm" variant="primary" leftIcon={<UploadCloud size={16} />}>Upload File</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {files.map((f, i) => (
          <Card key={i} padding="md" className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-[var(--plt-radius)] bg-[var(--plt-muted)]">{f.icon}</div>
              <div>
                <h4 className="font-bold text-xs text-[var(--plt-fg)] truncate max-w-[140px]">{f.name}</h4>
                <p className="text-[10px] text-slate-400 mt-0.5">{f.size} • {f.updated}</p>
              </div>
            </div>
            <Badge variant="outline">Synced</Badge>
          </Card>
        ))}
      </div>
    </div>
  );
};
