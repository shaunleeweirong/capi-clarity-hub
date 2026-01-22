import HealthScore from '@/components/HealthScore';
import CAPICompanion from '@/components/CAPICompanion';
import MatchRateTrend from '@/components/charts/MatchRateTrend';
import IdentifierPerformance from '@/components/charts/IdentifierPerformance';
import KeyDistribution from '@/components/charts/KeyDistribution';
import LatencyPie from '@/components/charts/LatencyPie';
import ConversionTable from '@/components/ConversionTable';

// Import mock data
import accountSummary from '@/data/accountSummary.json';
import conversionPerformance from '@/data/conversionPerformance.json';
import keyHealth from '@/data/keyHealth.json';
import attributionWindow from '@/data/attributionWindow.json';
import aiInsights from '@/data/aiInsights.json';

import {
  AccountSummary,
  ConversionPerformance,
  KeyHealth,
  AttributionWindow,
  AIInsightsData,
} from '@/types';

// Type assertions for JSON imports
const accountData = accountSummary as AccountSummary;
const conversionData = conversionPerformance as ConversionPerformance[];
const keyData = keyHealth as KeyHealth;
const attributionData = attributionWindow as AttributionWindow;
const aiData = aiInsights as AIInsightsData;

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Header */}
      <header className="bg-white border-b border-[var(--border-color)] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[var(--linkedin-blue)] flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                </svg>
              </div>
              <div>
                <h1 className="text-base font-semibold text-[var(--foreground)]">CAPI Clarity Hub</h1>
                <p className="text-xs text-[var(--text-secondary)]">Signal Health Dashboard</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm text-[var(--text-secondary)]">
                Advertiser ID: {accountData.advertiserId}
              </span>
              <span className="px-2 py-1 bg-[var(--background)] text-[var(--text-secondary)] text-xs font-medium rounded">
                {accountData.geoRegion}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-6">
        {/* Hero Section: Health Score + AI Companion */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
          <HealthScore
            score={accountData.healthScore}
            matchRate={accountData.l30dSummary.globalMatchRate}
            accountName={accountData.accountName}
            status={accountData.l30dSummary.status}
          />
          <CAPICompanion summary={aiData.summary} insights={aiData.insights} />
        </section>

        {/* Stats Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg p-4 border border-[var(--border-color)]">
            <p className="text-sm text-[var(--text-secondary)] mb-1">Total Streamed</p>
            <p className="text-2xl font-bold text-[var(--foreground)]">
              {accountData.l30dSummary.totalStreamed.toLocaleString()}
            </p>
            <p className="text-xs text-[var(--text-muted)] mt-1">L30D Events</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-[var(--border-color)]">
            <p className="text-sm text-[var(--text-secondary)] mb-1">Total Matched</p>
            <p className="text-2xl font-bold text-[var(--success-green)]">
              {accountData.l30dSummary.totalMatched.toLocaleString()}
            </p>
            <p className="text-xs text-[var(--text-muted)] mt-1">Successfully Matched</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-[var(--border-color)]">
            <p className="text-sm text-[var(--text-secondary)] mb-1">Global Match Rate</p>
            <p className="text-2xl font-bold text-[var(--linkedin-blue)]">
              {accountData.l30dSummary.globalMatchRate}%
            </p>
            <p className="text-xs text-[var(--text-muted)] mt-1">Above 40% Target</p>
          </div>
        </section>

        {/* Charts Row */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          <MatchRateTrend data={accountData.matchRateTrend} />
          <IdentifierPerformance data={accountData.identifierPerformance} />
          <KeyDistribution data={keyData} />
        </section>

        {/* Latency Chart */}
        <section className="mb-6">
          <LatencyPie data={attributionData} />
        </section>

        {/* Conversion Table */}
        <section>
          <ConversionTable data={conversionData} />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-[var(--border-color)] mt-6">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between text-sm text-[var(--text-secondary)]">
            <span>CAPI Clarity Hub - Hack Week 2026</span>
            <span>Theme: &quot;Game On!&quot; - Gamifying Signal Health</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
