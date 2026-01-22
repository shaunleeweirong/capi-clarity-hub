'use client';

import { useState, useRef } from 'react';
import { Conversion } from '@/types';
import SignalHealthPopup from './SignalHealthPopup';

interface ConversionTrackingTableProps {
  conversions: Conversion[];
}

export default function ConversionTrackingTable({ conversions }: ConversionTrackingTableProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [activePopup, setActivePopup] = useState<string | null>(null);
  const [popupPosition, setPopupPosition] = useState<{ top: number; left: number } | null>(null);
  const badgeRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  const filteredConversions = conversions.filter(conversion => {
    const matchesSearch = conversion.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || conversion.status === statusFilter;
    const matchesCategory = categoryFilter === 'All' || conversion.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const categories = ['All', ...new Set(conversions.map(c => c.category))];

  const handleStatusClick = (conversionId: string) => {
    if (activePopup === conversionId) {
      setActivePopup(null);
      setPopupPosition(null);
      return;
    }

    const badgeElement = badgeRefs.current[conversionId];
    if (badgeElement) {
      const rect = badgeElement.getBoundingClientRect();
      const popupHeight = 320; // Approximate popup height
      const popupWidth = 320;  // w-80 = 20rem = 320px
      const padding = 8;       // Gap between badge and popup

      const viewportHeight = window.innerHeight;
      const viewportWidth = window.innerWidth;

      // Check if popup fits below
      const fitsBelow = rect.bottom + padding + popupHeight <= viewportHeight;

      // Calculate vertical position
      let top: number;
      if (fitsBelow) {
        top = rect.bottom + window.scrollY + padding;
      } else {
        // Position above the badge
        top = rect.top + window.scrollY - popupHeight - padding;
      }

      // Check horizontal overflow
      let left = rect.left + window.scrollX;
      if (left + popupWidth > viewportWidth) {
        left = viewportWidth - popupWidth - padding;
      }

      setPopupPosition({ top, left });
    }
    setActivePopup(conversionId);
  };

  const closePopup = () => {
    setActivePopup(null);
    setPopupPosition(null);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="bg-white rounded-lg border border-[var(--border-color)]">
      {/* Table Header with Search and Filters */}
      <div className="p-4 border-b border-[var(--border-color)]">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            {/* Search Input */}
            <div className="relative flex-1 max-w-sm">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                placeholder="Search conversions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm border border-[var(--border-color)] rounded focus:outline-none focus:border-[var(--linkedin-blue)] focus:ring-1 focus:ring-[var(--linkedin-blue)]"
              />
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 text-sm border border-[var(--border-color)] rounded bg-white focus:outline-none focus:border-[var(--linkedin-blue)] focus:ring-1 focus:ring-[var(--linkedin-blue)]"
            >
              <option value="All">All statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>

            {/* Category Filter */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-2 text-sm border border-[var(--border-color)] rounded bg-white focus:outline-none focus:border-[var(--linkedin-blue)] focus:ring-1 focus:ring-[var(--linkedin-blue)]"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'All' ? 'All categories' : category}
                </option>
              ))}
            </select>
          </div>

          {/* Create Conversion Button */}
          <button className="px-4 py-2 text-sm font-semibold text-white bg-[var(--linkedin-blue)] rounded-full hover:bg-[var(--linkedin-blue-dark)] transition-colors duration-100">
            Create conversion
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[var(--border-color)]">
              <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                <input type="checkbox" className="rounded border-[var(--border-color)]" />
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                Name
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                Data source
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                Category
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                Ad sets selected
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                Value
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">
                Date
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredConversions.map((conversion) => (
              <tr
                key={conversion.id}
                className="border-b border-[var(--border-color)] hover:bg-[var(--surface-tint)] transition-colors duration-100"
              >
                <td className="px-4 py-3">
                  <input type="checkbox" className="rounded border-[var(--border-color)]" />
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm font-medium text-[var(--foreground)]">
                    {conversion.name}
                  </span>
                </td>
                <td className="px-4 py-3 relative">
                  <button
                    ref={(el) => { badgeRefs.current[conversion.id] = el; }}
                    onClick={() => handleStatusClick(conversion.id)}
                    className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded cursor-pointer transition-all duration-100 ${
                      conversion.status === 'Active'
                        ? 'bg-[var(--success-green-light)] text-[var(--success-green)] hover:ring-2 hover:ring-[var(--success-green)] hover:ring-opacity-30'
                        : 'bg-[var(--background)] text-[var(--text-muted)]'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      conversion.status === 'Active' ? 'bg-[var(--success-green)]' : 'bg-[var(--text-muted)]'
                    }`}></span>
                    {conversion.status}
                  </button>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-[var(--text-secondary)]">
                    {conversion.dataSource || '—'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-[var(--text-secondary)]">
                    {conversion.category}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-[var(--text-secondary)]">
                    {conversion.adSetsSelected}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-[var(--text-secondary)]">
                    ${conversion.value}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-[var(--text-secondary)]">
                    {formatDate(conversion.date)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Results Count */}
      <div className="p-4 border-t border-[var(--border-color)]">
        <span className="text-sm text-[var(--text-secondary)]">
          {filteredConversions.length} conversion{filteredConversions.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Signal Health Popup */}
      {activePopup && popupPosition && (
        <SignalHealthPopup
          signalHealth={conversions.find(c => c.id === activePopup)?.signalHealth!}
          position={popupPosition}
          onClose={closePopup}
        />
      )}
    </div>
  );
}
