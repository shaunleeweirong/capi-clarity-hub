'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { MatchRateTrendPoint } from '@/types';

interface MatchRateTrendProps {
  data: MatchRateTrendPoint[];
}

export default function MatchRateTrend({ data }: MatchRateTrendProps) {
  // Format date for display
  const formattedData = data.map((d) => ({
    ...d,
    displayDate: new Date(d.date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    }),
  }));

  return (
    <div className="bg-white rounded-lg p-4 border border-[var(--border-color)]">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-[var(--foreground)]">Match Rate Trend</h3>
        <p className="text-sm text-[var(--text-secondary)]">L30D Performance</p>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={formattedData}
            margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
            <XAxis
              dataKey="displayDate"
              tick={{ fontSize: 12, fill: '#666666' }}
              tickLine={false}
              axisLine={{ stroke: '#E0E0E0' }}
            />
            <YAxis
              domain={[0, 100]}
              tick={{ fontSize: 12, fill: '#666666' }}
              tickLine={false}
              axisLine={{ stroke: '#E0E0E0' }}
              tickFormatter={(value) => `${value}%`}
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
              y={40}
              stroke="#CC1016"
              strokeDasharray="5 5"
              label={{
                value: '40% Target',
                position: 'right',
                fill: '#CC1016',
                fontSize: 11,
              }}
            />
            <Line
              type="monotone"
              dataKey="matchRate"
              stroke="#0A66C2"
              strokeWidth={3}
              dot={{ fill: '#0A66C2', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: '#0A66C2' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
