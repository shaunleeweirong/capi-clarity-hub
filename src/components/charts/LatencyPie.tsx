'use client';

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';
import { AttributionWindow } from '@/types';

interface LatencyPieProps {
  data: AttributionWindow;
}

export default function LatencyPie({ data }: LatencyPieProps) {
  const { globalStats, distribution } = data;

  // Calculate total for percentage
  const total = distribution.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="bg-white rounded-lg p-4 border border-[var(--border-color)]">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-[var(--foreground)]">Attribution Window</h3>
        <p className="text-sm text-[var(--text-secondary)]">Event Latency Distribution</p>
      </div>

      <div className="flex items-center gap-8">
        {/* Donut Chart */}
        <div className="w-48 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={distribution}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={70}
                dataKey="value"
                nameKey="label"
                paddingAngle={2}
              >
                {distribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E0E0E0',
                  borderRadius: '8px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                }}
                formatter={(value, name) => [
                  `${Number(value).toLocaleString()} (${((Number(value) / total) * 100).toFixed(1)}%)`,
                  name,
                ]}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Stats & Legend */}
        <div className="flex-1 space-y-4">
          {/* Distribution Items */}
          {distribution.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-[var(--foreground)]">{item.label}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-semibold text-[var(--foreground)]">
                  {item.value.toLocaleString()}
                </span>
                <span className="text-xs text-[var(--text-muted)] ml-1">
                  ({((item.value / total) * 100).toFixed(1)}%)
                </span>
              </div>
            </div>
          ))}

          {/* Divider */}
          <div className="border-t border-[var(--border-color)] pt-4">
            <h4 className="text-sm font-semibold text-[var(--foreground)] mb-2">Window Stats</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">Outside Click Window</span>
                <span className="font-semibold text-[var(--warning-yellow)]">
                  {globalStats.percentOutsideClickWindow}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">Outside View Window</span>
                <span className="font-semibold text-[var(--warning-yellow)]">
                  {globalStats.percentOutsideViewWindow}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
