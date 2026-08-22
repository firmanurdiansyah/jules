import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Progress } from '../ui/Progress';
import { Wifi, Server, Cpu, ShieldAlert } from 'lucide-react';

export const NMSBlock: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-[var(--plt-fg)]">NMS / Network Operations Center</h2>
          <p className="text-xs text-slate-500">Live ISP node bandwidth monitoring & telemetry</p>
        </div>
        <Badge variant="neon" className="animate-pulse">SYSTEM ACTIVE - NOC 2026</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card padding="md" variant="neon" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-[#00ffc2]">Core Switch Alpha</span>
            <Server size={18} className="text-[#00ffc2]" />
          </div>
          <p className="font-mono text-2xl font-black">99.98% UPTIME</p>
          <Progress value={84} label="Interface Load" variant="neon" showValue />
        </Card>

        <Card padding="md" variant="neon" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-[#00ffc2]">FTTH OLT Gateway 04</span>
            <Wifi size={18} className="text-[#00ffc2]" />
          </div>
          <p className="font-mono text-2xl font-black">1.2 Tbps</p>
          <Progress value={62} label="Optical Throughput" variant="neon" showValue />
        </Card>

        <Card padding="md" variant="neon" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold text-amber-400">Edge Firewall Beta</span>
            <Cpu size={18} className="text-amber-400" />
          </div>
          <p className="font-mono text-2xl font-black text-amber-400">92% CPU LOAD</p>
          <Progress value={92} label="CPU Thermal Stress" variant="danger" showValue />
        </Card>
      </div>

      <Card padding="md" className="flex items-center justify-between border-rose-500/30 bg-rose-500/5">
        <div className="flex items-center gap-3">
          <ShieldAlert size={24} className="text-rose-500 shrink-0" />
          <div>
            <h4 className="font-bold text-sm text-[var(--plt-fg)]">Active BGP Route Anomaly Detected</h4>
            <p className="text-xs text-slate-400 font-mono">AS45102 Packet loss spikes recorded at Subsea Cable Landing Station 2</p>
          </div>
        </div>
        <Badge variant="error">CRITICAL</Badge>
      </Card>
    </div>
  );
};
