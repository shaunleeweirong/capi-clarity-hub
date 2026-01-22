'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  ReferenceLine,
} from 'recharts';
import { IdentifierPerformance as IdentifierPerformanceType } from '@/types';

interface IdentifierPerformanceProps {
  data: IdentifierPerformanceType[];
}

export default function IdentifierPerformance({ data }: IdentifierPerformanceProps) {
  // Sort by match rate descending
  const sortedData = [...data].sort((a, b) => b.matchRate - a.matchRate);

  return (
    <div className="bg-white rounded-lg p-4 border border-[var(--border-color)]">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-[var(--foreground)]">Identifier Performance</h3>
        <p className="text-sm text-[var(--text-secondary)]">Match Rate by Key Type</p>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={sortedData}
            layout="vertical"
            margin={{ top: 10, right: 30, left: 60, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" horizontal={false} />
            <XAxis
              type="number"
              domain={[0, 100]}
              tick={{ fontSize: 12, fill: '#666666' }}
              tickLine={false}
              axisLine={{ stroke: '#E0E0E0' }}
              tickFormatter={(value) => `${value}%`}
            />
            <YAxis
              type="category"
              dataKey="key"
              tick={{ fontSize: 12, fill: '#191919', fontWeight: 500 }}
              tickLine={false}
              axisLine={{ stroke: '#E0E0E0' }}
              width={80}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E0E0E0',
                borderRadius: '8px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              }}
              formatter={(value) => [`${Number(value).toFixed(1)}%`, 'Match Rate']}
            />
            {/* 40% Threshold Line */}
            <ReferenceLine
              x={40}
              stroke="#CC1016"
              strokeDasharray="5 5"
            />
            <Bar dataKey="matchRate" radius={[0, 4, 4, 0]} maxBarSize={30}>
              {sortedData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.status === 'Healthy' ? '#057642' : '#CC1016'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm bg-[var(--success-green)]" />
          <span className="text-[var(--text-secondary)]">Healthy (&gt;40%)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm bg-[var(--critical-red)]" />
          <span className="text-[var(--text-secondary)]">Critical (&lt;40%)</span>
        </div>
      </div>
    </div>
  );
}
