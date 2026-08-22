import React from 'react';
import {
  LineChart as RechartsLine,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export interface LineChartProps {
  data: Array<{ name: string; [key: string]: string | number }>;
  dataKeys: { key: string; color: string }[];
  height?: number;
}

export const LineChart: React.FC<LineChartProps> = ({ data, dataKeys, height = 300 }) => {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsLine data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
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
            <Line key={key} type="monotone" dataKey={key} stroke={color} strokeWidth={2} dot={{ r: 3 }} />
          ))}
        </RechartsLine>
      </ResponsiveContainer>
    </div>
  );
};
