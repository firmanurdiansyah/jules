import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Server, Cpu, Wifi, Activity } from 'lucide-react';

export interface TopologyNode {
  id: string;
  name: string;
  type: 'core' | 'olt' | 'pop';
  status: 'online' | 'warning' | 'offline';
  ip: string;
}

export const TopologyMap: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<TopologyNode | null>({
    id: 'n1',
    name: 'Core Router Alpha',
    type: 'core',
    status: 'online',
    ip: '10.0.0.1',
  });

  const nodes: TopologyNode[] = [
    { id: 'n1', name: 'Core Router Alpha', type: 'core', status: 'online', ip: '10.0.0.1' },
    { id: 'n2', name: 'OLT Node North', type: 'olt', status: 'online', ip: '10.0.4.12' },
    { id: 'n3', name: 'OLT Node South', type: 'olt', status: 'warning', ip: '10.0.4.15' },
    { id: 'n4', name: 'POP Distribution 01', type: 'pop', status: 'online', ip: '10.0.8.22' },
  ];

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-[var(--plt-fg)]">3D Fiber Topology Network Map</h3>
          <p className="text-xs text-slate-500">Subsea cable & OLT node connection matrix</p>
        </div>
        <Badge variant="neon"><Activity size={12} className="mr-1" /> Mesh Active</Badge>
      </div>

      <Card padding="md" variant="neon" className="relative min-h-[220px] flex flex-col justify-between overflow-hidden">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 z-10">
          {nodes.map((node) => (
            <button
              key={node.id}
              onClick={() => setSelectedNode(node)}
              className={`p-3 rounded-[var(--plt-radius)] border text-left transition-all ${
                selectedNode?.id === node.id
                  ? 'border-[#00ffc2] bg-[#00ffc2]/10 shadow-[0_0_12px_rgba(0,255,194,0.3)]'
                  : 'border-[var(--plt-border)] bg-[var(--plt-card)]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                {node.type === 'core' && <Server size={18} className="text-[#00ffc2]" />}
                {node.type === 'olt' && <Cpu size={18} className="text-amber-400" />}
                {node.type === 'pop' && <Wifi size={18} className="text-indigo-400" />}
                <Badge size="sm" variant={node.status === 'online' ? 'neon' : 'warning'}>
                  {node.status}
                </Badge>
              </div>
              <p className="font-bold text-xs text-[var(--plt-fg)]">{node.name}</p>
              <p className="font-mono text-[10px] text-slate-400 mt-1">{node.ip}</p>
            </button>
          ))}
        </div>

        {selectedNode && (
          <div className="mt-4 pt-3 border-t border-[var(--plt-border)] flex items-center justify-between font-mono text-xs text-[#00ffc2]">
            <span>Selected Node: {selectedNode.name} ({selectedNode.ip})</span>
            <span>Packet Latency: 1.2ms</span>
          </div>
        )}
      </Card>
    </div>
  );
};
