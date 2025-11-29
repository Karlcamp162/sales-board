'use client';

import React from 'react';
import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { SalesData } from '@/lib/data/mockSalesData';

interface PieChartProps {
  data: SalesData[];
  threshold?: number;
}

const COLORS = [
  '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6',
  '#ec4899', '#06b6d4', '#84cc16', '#f97316', '#6366f1',
  '#14b8a6', '#a855f7'
];

export const PieChart: React.FC<PieChartProps> = ({ data, threshold = 0 }) => {
  const filteredData = data
    .filter(item => item.sales >= threshold)
    .map(item => ({
      month: item.month,
      sales: item.sales,
    })) as Array<{ month: string; sales: number; [key: string]: string | number }>;

  return (
    <ResponsiveContainer width="100%" height={400}>
      <RechartsPieChart>
        <Pie
          data={filteredData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={(props: any) => {
            const { cx, cy, midAngle, innerRadius, outerRadius, percent, index } = props;
            const RADIAN = Math.PI / 180;
            const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
            const x = cx + radius * Math.cos(-midAngle * RADIAN);
            const y = cy + radius * Math.sin(-midAngle * RADIAN);
            const month = filteredData[index]?.month || '';
            return (
              <text
                x={x}
                y={y}
                fill="white"
                textAnchor={x > cx ? 'start' : 'end'}
                dominantBaseline="central"
                fontSize={12}
                fontWeight="bold"
              >
                {`${month}: ${(percent * 100).toFixed(0)}%`}
              </text>
            );
          }}
          outerRadius={120}
          fill="#8884d8"
          dataKey="sales"
          nameKey="month"
        >
          {filteredData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip 
          formatter={(value: number) => `$${value.toLocaleString()}`}
        />
        <Legend />
      </RechartsPieChart>
    </ResponsiveContainer>
  );
};

