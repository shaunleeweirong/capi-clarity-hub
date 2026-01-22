'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { SignalHealth } from '@/types';

interface SignalHealthPopupProps {
  signalHealth: SignalHealth;
  position: { top: number; left: number };
  onClose: () => void;
}

export default function SignalHealthPopup({ signalHealth, position, onClose }: SignalHealthPopupProps) {
  const router = useRouter();
  const popupRef = useRef<HTMLDivElement>(null);

  // Close popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  // Close popup on Escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const handleLearnMore = () => {
    router.push('/dashboard');
  };

  const TrendIndicator = ({ value, inverted = false }: { value: number; inverted?: boolean }) => {
    const isPositive = inverted ? value < 0 : value > 0;
    const isNegative = inverted ? value > 0 : value < 0;

    return (
      <span className={`inline-flex items-center gap-0.5 text-xs font-medium ${
        isPositive ? 'text-[var(--success-green)]' : isNegative ? 'text-[var(--critical-red)]' : 'text-[var(--text-muted)]'
      }`}>
        {value > 0 && (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        )}
        {value < 0 && (
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        )}
        {Math.abs(value)}% WoW
      </span>
    );
  };

  return (
    <div
      ref={popupRef}
      className="fixed z-50 bg-white rounded-lg border border-[var(--border-color)] shadow-lg w-80"
      style={{
        top: position.top,
        left: position.left,
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b border-[var(--border-color)]">
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          Signal health - Last 7 days
        </h3>
        <button
          onClick={onClose}
          className="p-1 rounded hover:bg-[var(--surface-tint)] transition-colors duration-100"
          aria-label="Close"
        >
          <svg className="w-4 h-4 text-[var(--text-secondary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Metrics */}
      <div className="p-4 space-y-4">
        {/* Events */}
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-[var(--text-secondary)] mb-1">Events</p>
            <p className="text-xl font-bold text-[var(--foreground)]">
              {signalHealth.events.toLocaleString()}
            </p>
          </div>
          <TrendIndicator value={signalHealth.eventsWoW} />
        </div>

        {/* Match Rate */}
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-[var(--text-secondary)] mb-1">Healthy match rate</p>
            <div className="flex items-baseline gap-2">
              <p className="text-xl font-bold text-[var(--foreground)]">
                {signalHealth.matchRate}%
              </p>
              <span className={`text-xs px-1.5 py-0.5 rounded ${
                signalHealth.matchRate >= 40
                  ? 'bg-[var(--success-green-light)] text-[var(--success-green)]'
                  : signalHealth.matchRate >= 25
                    ? 'bg-[var(--warning-yellow-light)] text-[var(--warning-yellow)]'
                    : 'bg-[var(--critical-red-light)] text-[var(--critical-red)]'
              }`}>
                {signalHealth.matchRate >= 40 ? 'Healthy' : signalHealth.matchRate >= 25 ? 'Fair' : 'Low'}
              </span>
            </div>
          </div>
          <TrendIndicator value={signalHealth.matchRateWoW} />
        </div>

        {/* Progress Bar */}
        <div className="space-y-1">
          <div className="h-2 bg-[var(--background)] rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                signalHealth.matchRate >= 40
                  ? 'bg-[var(--success-green)]'
                  : signalHealth.matchRate >= 25
                    ? 'bg-[var(--warning-yellow)]'
                    : 'bg-[var(--critical-red)]'
              }`}
              style={{ width: `${Math.min(signalHealth.matchRate, 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-[var(--text-muted)]">
            <span>0%</span>
            <span className="text-[var(--success-green)]">40% target</span>
            <span>100%</span>
          </div>
        </div>

        {/* Attribution Info */}
        <div className="pt-2 border-t border-[var(--border-color)]">
          <p className="text-xs text-[var(--text-secondary)]">
            Attributed to <span className="font-medium">{signalHealth.attributedAdSets} ad set{signalHealth.attributedAdSets !== 1 ? 's' : ''}</span> - Last seen {signalHealth.lastSeen}
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="p-3 bg-[var(--background)] border-t border-[var(--border-color)] rounded-b-lg">
        <button
          onClick={handleLearnMore}
          className="w-full flex items-center justify-center gap-2 text-sm font-semibold text-[var(--linkedin-blue)] hover:text-[var(--linkedin-blue-dark)] transition-colors duration-100"
        >
          Learn more in CAPI Clarity Hub
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
