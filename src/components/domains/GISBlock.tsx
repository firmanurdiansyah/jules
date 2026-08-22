import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { MapPin, Navigation, Layers, Globe } from 'lucide-react';

export const GISBlock: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-[var(--plt-fg)]">GIS Spatial Analytics Hub</h2>
          <p className="text-xs text-slate-500">Interactive geospatial asset mapping & territorial intelligence</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline"><Layers size={12} className="mr-1" /> Fiber Overlay</Badge>
          <Badge variant="outline"><Globe size={12} className="mr-1" /> Satellite Vector</Badge>
        </div>
      </div>

      <Card padding="none" className="relative h-80 bg-slate-950 flex items-center justify-center border-slate-800 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
        <div className="relative z-10 flex flex-col items-center text-center gap-3 p-6">
          <div className="p-4 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/40 animate-pulse">
            <Navigation size={32} />
          </div>
          <div>
            <h3 className="font-extrabold text-lg text-white">Spatial Map Engine Active</h3>
            <p className="text-xs text-slate-400 max-w-md mt-1">
              Rendering 14,200 geocoded optical node coordinates in Jakarta Metropolitan District.
            </p>
          </div>
          <div className="flex gap-2 mt-2">
            <Badge variant="neon"><MapPin size={10} className="mr-1" /> 124 Active POPs</Badge>
            <Badge variant="success">Optical Loss &lt; 0.2dB</Badge>
          </div>
        </div>
      </Card>
    </div>
  );
};
