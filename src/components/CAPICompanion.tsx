'use client';

import { useState } from 'react';
import { AIInsight, Severity } from '@/types';

interface CAPICompanionProps {
  summary: string;
  insights: AIInsight[];
}

// Severity-based left border colors
const borderColors: Record<Severity, string> = {
  HIGH: 'border-l-4 border-l-[var(--critical-red)]',
  MEDIUM: 'border-l-4 border-l-[var(--warning-yellow)]',
  LOW: 'border-l-4 border-l-[var(--success-green)]',
};

// Chevron icon for expand/collapse
const ChevronIcon = ({ expanded }: { expanded: boolean }) => (
  <svg
    className={`w-5 h-5 text-[var(--text-muted)] transition-transform duration-100 ease-[cubic-bezier(0.4,0,0.2,1)] ${expanded ? 'rotate-180' : ''}`}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

const SeverityIcon = ({ severity }: { severity: Severity }) => {
  switch (severity) {
    case 'HIGH':
      return (
        <div className="w-8 h-8 rounded-full bg-[var(--critical-red-light)] flex items-center justify-center flex-shrink-0">
          <svg className="w-4 h-4 text-[var(--critical-red)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
      );
    case 'MEDIUM':
      return (
        <div className="w-8 h-8 rounded-full bg-[var(--warning-yellow-light)] flex items-center justify-center flex-shrink-0">
          <svg className="w-4 h-4 text-[var(--warning-yellow)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      );
    case 'LOW':
      return (
        <div className="w-8 h-8 rounded-full bg-[var(--success-green-light)] flex items-center justify-center flex-shrink-0">
          <svg className="w-4 h-4 text-[var(--success-green)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      );
  }
};

const TypeBadge = ({ type }: { type: string }) => {
  const colors: Record<string, string> = {
    OPPORTUNITY: 'bg-[var(--linkedin-blue-light)] text-[var(--linkedin-blue)]',
    ANOMALY: 'bg-[var(--warning-yellow-light)] text-[var(--warning-yellow)]',
    INFO: 'bg-[var(--background)] text-[var(--text-secondary)]',
  };

  return (
    <span className={`px-2 py-1 rounded text-xs font-semibold ${colors[type] || colors.INFO}`}>
      {type}
    </span>
  );
};

export default function CAPICompanion({ summary, insights }: CAPICompanionProps) {
  // Start with all insights collapsed
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="bg-white rounded-lg border border-[var(--border-color)] h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-[var(--border-color)]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[var(--linkedin-blue)] flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-[var(--foreground)]">CAPI Companion</h3>
            <p className="text-xs text-[var(--text-secondary)]">AI-Powered Diagnostics</p>
          </div>
        </div>
      </div>

      {/* Summary Message */}
      <div className="px-4 py-3 bg-[var(--background)] border-b border-[var(--border-color)]">
        <div className="flex gap-3">
          <div className="w-6 h-6 rounded-full bg-[var(--linkedin-blue)] flex items-center justify-center flex-shrink-0 mt-0.5">
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
            </svg>
          </div>
          <p className="text-sm text-[var(--foreground)] leading-relaxed">{summary}</p>
        </div>
      </div>

      {/* Insights List */}
      <div className="flex-1 overflow-auto p-4 space-y-3">
        {insights.map((insight) => {
          const isExpanded = expandedId === insight.id;
          const isDismissAction = insight.action === 'Dismiss';

          return (
            <div
              key={insight.id}
              className={`rounded-lg bg-[var(--background)] ${borderColors[insight.severity]} transition-all duration-100 ease-[cubic-bezier(0.4,0,0.2,1)]`}
            >
              {/* Always visible: header with icon, badge, title, chevron */}
              <div
                className="p-4 flex items-center gap-3 cursor-pointer hover:bg-[var(--surface-tint)] rounded-r-lg transition-colors duration-100 ease-[cubic-bezier(0.4,0,0.2,1)]"
                onClick={() => toggleExpand(insight.id)}
              >
                <SeverityIcon severity={insight.severity} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <TypeBadge type={insight.type} />
                  </div>
                  <h4 className="font-semibold text-[var(--foreground)]">{insight.title}</h4>
                </div>
                <ChevronIcon expanded={isExpanded} />
              </div>

              {/* Collapsible: description + action */}
              {isExpanded && (
                <div className="px-4 pb-4 pl-[60px]">
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-3">
                    {insight.description}
                  </p>
                  {isDismissAction ? (
                    <button className="text-sm text-[var(--text-muted)] hover:text-[var(--text-secondary)]">
                      {insight.action}
                    </button>
                  ) : (
                    <button className="text-sm font-semibold text-[var(--linkedin-blue)] hover:text-[var(--linkedin-blue-dark)] flex items-center gap-1">
                      {insight.action}
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-[var(--border-color)]">
        <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span>Last analyzed: Today</span>
          <button className="flex items-center gap-1 text-[var(--linkedin-blue)] hover:text-[var(--linkedin-blue-dark)] font-semibold">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Re-analyze
          </button>
        </div>
      </div>
    </div>
  );
}
