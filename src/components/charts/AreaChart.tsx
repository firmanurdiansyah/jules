import React from 'react';
import {
  AreaChart as RechartsArea,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export interface DataPoint {
  name: string;
  [key: string]: string | number;
}

export interface AreaChartProps {
  data: DataPoint[];
  dataKeys: { key: string; color: string; label?: string }[];
  height?: number;
}

export const AreaChart: React.FC<AreaChartProps> = ({ data, dataKeys, height = 300 }) => {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsArea data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            {dataKeys.map(({ key, color }) => (
              <linearGradient key={key} id={`gradient-${key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.4} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
          <XAxis dataKey="name" stroke="#888888" fontSize={11} tickLine={false} />
          <YAxis stroke="#888888" fontSize={11} tickLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--plt-card)',
              borderColor: 'var(--plt-border)',
              borderRadius: 'var(--plt-radius)',
              color: 'var(--plt-fg)',
              fontSize: '12px',
            }}
          />
          {dataKeys.map(({ key, color }) => (
            <Area
              key={key}
              type="monotone"
              dataKey={key}
              stroke={color}
              strokeWidth={2}
              fillOpacity={1}
              fill={`url(#gradient-${key})`}
            />
          ))}
        </RechartsArea>
      </ResponsiveContainer>
    </div>
  );
};
