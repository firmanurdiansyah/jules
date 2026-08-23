import React from 'react';
import {
  BarChart as RechartsBar,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export interface BarChartProps {
  data: Array<{ name: string; [key: string]: string | number }>;
  dataKeys: { key: string; color: string }[];
  height?: number;
}

export const BarChart: React.FC<BarChartProps> = ({ data, dataKeys, height = 300 }) => {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsBar data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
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
            <Bar key={key} dataKey={key} fill={color} radius={[4, 4, 0, 0]} />
          ))}
        </RechartsBar>
      </ResponsiveContainer>
    </div>
  );
};
