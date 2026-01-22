import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import ConversionTrackingTable from '@/components/ConversionTrackingTable';
import conversionsData from '@/data/conversions.json';
import { Conversion } from '@/types';

const conversions = conversionsData as Conversion[];

export default function ConversionTrackingPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] flex flex-col">
      {/* Header */}
      <Header />

      {/* Main Layout */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          {/* Page Header */}
          <div className="bg-white border-b border-[var(--border-color)]">
            <div className="px-6 py-4">
              <h1 className="text-xl font-semibold text-[var(--foreground)]">Conversion tracking</h1>
              <p className="text-sm text-[var(--text-secondary)] mt-1">
                Track and optimize your conversion events across campaigns
              </p>
            </div>
          </div>

          {/* Info Banner */}
          <div className="px-6 py-4">
            <div className="bg-[var(--linkedin-blue-light)] border border-[var(--linkedin-blue)] border-opacity-20 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <svg className="w-5 h-5 text-[var(--linkedin-blue)]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-[var(--linkedin-blue-dark)]">
                    Key page view conversion
                  </p>
                  <p className="text-sm text-[var(--text-secondary)] mt-1">
                    Click on any &quot;Active&quot; status badge to view signal health metrics and access the CAPI Clarity Hub for detailed analytics.
                  </p>
                </div>
                <button className="flex-shrink-0 text-[var(--text-muted)] hover:text-[var(--text-secondary)]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Conversion Table */}
          <div className="px-6 pb-6">
            <ConversionTrackingTable conversions={conversions} />
          </div>
        </main>
      </div>
    </div>
  );
}
