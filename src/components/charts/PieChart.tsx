import React from 'react';
import {
  PieChart as RechartsPie,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export interface PieChartProps {
  data: Array<{ name: string; value: number }>;
  colors: string[];
  height?: number;
}

export const PieChart: React.FC<PieChartProps> = ({ data, colors, height = 300 }) => {
  return (
    <div style={{ width: '100%', height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsPie>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--plt-card)',
              borderColor: 'var(--plt-border)',
              borderRadius: 'var(--plt-radius)',
              color: 'var(--plt-fg)',
              fontSize: '12px',
            }}
          />
        </RechartsPie>
      </ResponsiveContainer>
    </div>
  );
};
