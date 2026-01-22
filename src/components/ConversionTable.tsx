'use client';

import { useState } from 'react';
import { ConversionPerformance } from '@/types';

interface ConversionTableProps {
  data: ConversionPerformance[];
}

type SortKey = keyof ConversionPerformance;
type SortDirection = 'asc' | 'desc';

export default function ConversionTable({ data }: ConversionTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>('matchRate');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('desc');
    }
  };

  const sortedData = [...data].sort((a, b) => {
    const aValue = a[sortKey];
    const bValue = b[sortKey];

    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return sortDirection === 'asc'
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    }

    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
    }

    return 0;
  });

  const SortIcon = ({ columnKey }: { columnKey: SortKey }) => {
    if (sortKey !== columnKey) {
      return (
        <svg className="w-4 h-4 text-[var(--text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
        </svg>
      );
    }
    return sortDirection === 'asc' ? (
      <svg className="w-4 h-4 text-[var(--linkedin-blue)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
      </svg>
    ) : (
      <svg className="w-4 h-4 text-[var(--linkedin-blue)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    );
  };

  return (
    <div className="bg-white rounded-lg border border-[var(--border-color)] overflow-hidden">
      <div className="p-4 border-b border-[var(--border-color)]">
        <h3 className="text-base font-semibold text-[var(--foreground)]">Conversion Performance</h3>
        <p className="text-sm text-[var(--text-secondary)]">By Conversion Rule</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[var(--background)] border-b border-[var(--border-color)]">
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider hover:text-[var(--foreground)]"
                >
                  Conversion
                  <SortIcon columnKey="name" />
                </button>
              </th>
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('partner')}
                  className="flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider hover:text-[var(--foreground)]"
                >
                  Partner
                  <SortIcon columnKey="partner" />
                </button>
              </th>
              <th className="text-left py-3 px-4">
                <button
                  onClick={() => handleSort('type')}
                  className="flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider hover:text-[var(--foreground)]"
                >
                  Type
                  <SortIcon columnKey="type" />
                </button>
              </th>
              <th className="text-right py-3 px-4">
                <button
                  onClick={() => handleSort('totalStreamed')}
                  className="flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider hover:text-[var(--foreground)] ml-auto"
                >
                  Streamed
                  <SortIcon columnKey="totalStreamed" />
                </button>
              </th>
              <th className="text-right py-3 px-4">
                <button
                  onClick={() => handleSort('totalMatched')}
                  className="flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider hover:text-[var(--foreground)] ml-auto"
                >
                  Matched
                  <SortIcon columnKey="totalMatched" />
                </button>
              </th>
              <th className="text-right py-3 px-4">
                <button
                  onClick={() => handleSort('matchRate')}
                  className="flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider hover:text-[var(--foreground)] ml-auto"
                >
                  Match Rate
                  <SortIcon columnKey="matchRate" />
                </button>
              </th>
              <th className="text-center py-3 px-4">
                <span className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                  Status
                </span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-color)]">
            {sortedData.map((conversion) => (
              <tr
                key={conversion.conversionId}
                className="hover:bg-[var(--background)] transition-colors"
              >
                <td className="py-4 px-4">
                  <div>
                    <p className="font-medium text-[var(--foreground)] truncate max-w-xs">
                      {conversion.name}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">ID: {conversion.conversionId}</p>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="text-sm text-[var(--foreground)]">{conversion.partner}</span>
                </td>
                <td className="py-4 px-4">
                  <span className="px-2 py-1 bg-[var(--background)] text-[var(--text-secondary)] text-xs font-medium rounded">
                    {conversion.type}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <span className="text-sm text-[var(--foreground)]">
                    {conversion.totalStreamed.toLocaleString()}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <span className="text-sm text-[var(--foreground)]">
                    {conversion.totalMatched.toLocaleString()}
                  </span>
                </td>
                <td className="py-4 px-4 text-right">
                  <span
                    className={`text-sm font-semibold ${
                      conversion.matchRate >= 40
                        ? 'text-[var(--success-green)]'
                        : 'text-[var(--critical-red)]'
                    }`}
                  >
                    {conversion.matchRate.toFixed(1)}%
                  </span>
                </td>
                <td className="py-4 px-4 text-center">
                  <span
                    className={`inline-flex items-center px-2 py-1 rounded text-xs font-semibold ${
                      conversion.status === 'Healthy'
                        ? 'bg-[var(--success-green-light)] text-[var(--success-green)]'
                        : 'bg-[var(--critical-red-light)] text-[var(--critical-red)]'
                    }`}
                  >
                    {conversion.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-4 py-3 bg-[var(--background)] border-t border-[var(--border-color)] flex items-center justify-between">
        <span className="text-sm text-[var(--text-secondary)]">
          {data.length} conversion{data.length !== 1 ? 's' : ''} total
        </span>
        <span className="text-sm text-[var(--text-secondary)]">
          Sorted by {sortKey} ({sortDirection === 'asc' ? 'ascending' : 'descending'})
        </span>
      </div>
    </div>
  );
}
