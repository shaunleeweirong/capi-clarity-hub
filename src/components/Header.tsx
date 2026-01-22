'use client';

export default function Header() {
  return (
    <header className="bg-white border-b border-[var(--border-color)] h-14 flex items-center justify-between px-4 sticky top-0 z-50">
      {/* Left Section - Logo */}
      <div className="flex items-center gap-2">
        {/* LinkedIn Logo */}
        <div className="flex items-center">
          <svg className="w-8 h-8 text-[var(--linkedin-blue)]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
          </svg>
        </div>

        {/* Divider */}
        <span className="text-[var(--text-muted)] mx-1">|</span>

        {/* Campaign Manager Text */}
        <span className="text-sm font-semibold text-[var(--foreground)]">Campaign Manager</span>
      </div>

      {/* Right Section - Actions */}
      <div className="flex items-center gap-2">
        {/* Help Button */}
        <button
          className="p-2 rounded-full hover:bg-[var(--surface-tint)] transition-colors duration-100"
          aria-label="Help"
        >
          <svg className="w-5 h-5 text-[var(--text-secondary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>

        {/* Notifications Button */}
        <button
          className="p-2 rounded-full hover:bg-[var(--surface-tint)] transition-colors duration-100 relative"
          aria-label="Notifications"
        >
          <svg className="w-5 h-5 text-[var(--text-secondary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          {/* Notification Badge */}
          <span className="absolute top-1 right-1 w-2 h-2 bg-[var(--critical-red)] rounded-full"></span>
        </button>

        {/* Profile Avatar */}
        <button
          className="ml-2 w-8 h-8 rounded-full bg-[var(--linkedin-blue)] flex items-center justify-center text-white text-sm font-medium hover:bg-[var(--linkedin-blue-dark)] transition-colors duration-100"
          aria-label="Profile"
        >
          JD
        </button>
      </div>
    </header>
  );
}
