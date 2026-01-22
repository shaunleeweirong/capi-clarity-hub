'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { KeyHealth } from '@/types';

interface KeyDistributionProps {
  data: KeyHealth;
}

export default function KeyDistribution({ data }: KeyDistributionProps) {
  // Merge streamed and matched data for comparison
  const chartData = data.streamedInput.map((streamed) => {
    const matched = data.matchedOutput.find((m) => m.key === streamed.key);
    return {
      key: streamed.key,
      streamed: streamed.percentage,
      matched: matched?.percentage || 0,
      gap: streamed.percentage - (matched?.percentage || 0),
    };
  });

  return (
    <div className="bg-white rounded-lg p-4 border border-[var(--border-color)]">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-[var(--foreground)]">Key Distribution</h3>
        <p className="text-sm text-[var(--text-secondary)]">Streamed vs Matched Analysis</p>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
            <XAxis
              dataKey="key"
              tick={{ fontSize: 12, fill: '#191919', fontWeight: 500 }}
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
              formatter={(value, name) => [
                `${Number(value).toFixed(1)}%`,
                name === 'streamed' ? 'Streamed' : 'Matched',
              ]}
            />
            <Legend
              verticalAlign="top"
              height={36}
              formatter={(value) => (
                <span className="text-sm text-[var(--text-secondary)]">
                  {value === 'streamed' ? 'Streamed Input' : 'Matched Output'}
                </span>
              )}
            />
            <Bar
              dataKey="streamed"
              fill="#0A66C2"
              radius={[4, 4, 0, 0]}
              maxBarSize={40}
            />
            <Bar
              dataKey="matched"
              fill="#057642"
              radius={[4, 4, 0, 0]}
              maxBarSize={40}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Gap Analysis */}
      <div className="mt-4 pt-4 border-t border-[var(--border-color)]">
        <h4 className="text-sm font-semibold text-[var(--foreground)] mb-2">Gap Analysis</h4>
        <div className="grid grid-cols-2 gap-4">
          {chartData.map((item) => (
            <div key={item.key} className="flex items-center justify-between text-sm">
              <span className="text-[var(--text-secondary)]">{item.key}</span>
              <span className={`font-semibold ${item.gap > 20 ? 'text-[var(--warning-yellow)]' : 'text-[var(--text-muted)]'}`}>
                {item.gap > 0 ? '-' : '+'}{Math.abs(item.gap).toFixed(1)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
