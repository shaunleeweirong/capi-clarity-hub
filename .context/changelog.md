# CAPI Clarity Hub - Changelog

## [1.0.0] - 2026-01-22

### Initial Release

#### Phase 1: Project Setup
- Initialized Next.js 16 project with App Router
- Configured TypeScript and Tailwind CSS v4
- Installed Recharts for data visualization
- Updated CLAUDE.md to use Tailwind CSS instead of Shadcn

#### Phase 2: Data Layer
- Created TypeScript interfaces for all data types
- Added 5 mock JSON data files:
  - `accountSummary.json` - Account health and match rate trends
  - `conversionPerformance.json` - Conversion rule performance
  - `keyHealth.json` - Key streaming and matching data
  - `attributionWindow.json` - Latency distribution
  - `aiInsights.json` - Simulated AI recommendations

#### Phase 3: Components
- **HealthScore:** Gamified circular progress with level indicator
- **CAPICompanion:** AI insight panel with severity icons
- **MatchRateTrend:** L30D line chart with 40% threshold
- **IdentifierPerformance:** Horizontal bar chart by key type
- **KeyDistribution:** Grouped bars for streamed vs matched
- **LatencyPie:** Donut chart for attribution window
- **ConversionTable:** Sortable data table with status badges

#### Phase 4: Layout
- Assembled responsive dashboard layout
- Added sticky header with account info
- Implemented LinkedIn warm color palette
- Created stats cards section
- Added footer with theme information

#### Phase 5: Testing & Documentation
- Verified TypeScript compilation
- Fixed Recharts formatter typing issues
- Build completed successfully
- Created architecture and changelog documentation

#### Style Guide Update
- Updated `docs/style.md` with LinkedIn Campaign Manager design system
- Documented LinkedIn brand colors (Blue #0A66C2, hover #004182)
- Added status colors (Green #057642, Red #CC1016, Yellow #915907)
- Defined neutral palette (text, borders, backgrounds)
- Specified typography hierarchy and font stack
- Documented component styles (buttons, cards, badges, toggles, inputs)
- Added table styling specifications
- Included layout structure diagram
- Added Recharts styling configuration
- Provided Tailwind config color reference

---

## [1.0.1] - 2026-01-22

### Style Guide Compliance Update

#### globals.css
- Updated background color from `#f8fafc` to LinkedIn's `#F3F2EF`
- Changed text primary from `#1e293b` to `#191919`
- Fixed success green from `#10B981` to LinkedIn's `#057642`
- Fixed critical red from `#EF4444` to LinkedIn's `#CC1016`
- Fixed warning yellow from `#F59E0B` to LinkedIn's `#915907`
- Added light variants for all status colors
- Added `--text-secondary` (#666666) and `--text-muted` (#8F8F8F)
- Added `--border-color` (#E0E0E0)
- Updated font stack to match LinkedIn Campaign Manager

#### Card Styling
- Changed border-radius from `rounded-2xl` (16px) to `rounded-lg` (8px)
- Removed shadows (flat design per LinkedIn style)
- Updated border color to use CSS variable

#### Status Badges
- Fixed badge colors to use style guide values
- Changed border-radius from pill (`rounded-full`) to `rounded` (4px)
- Applied correct background/text color combinations

#### Charts
- Updated grid stroke from `#f0f0f0` to `#E0E0E0`
- Changed axis stroke from `#e5e7eb` to `#E0E0E0`
- Fixed tick fill from `#9ca3af` to `#666666`
- Updated data colors: success green `#057642`, critical red `#CC1016`
- Fixed tooltip styling with correct border and shadow

#### Tables
- Updated header background to `#F3F2EF`
- Fixed column header colors to `#666666` (text-secondary)
- Adjusted cell padding to 16px (4 units)
- Applied correct status badge styling

#### Components Updated
- `HealthScore.tsx` - Colors, badge styling, progress ring
- `CAPICompanion.tsx` - Severity icons, type badges, borders
- `ConversionTable.tsx` - Header, rows, badges, footer
- `MatchRateTrend.tsx` - Grid, axis, tooltip, reference line
- `IdentifierPerformance.tsx` - All chart colors and legend
- `KeyDistribution.tsx` - Bars and gap analysis colors
- `LatencyPie.tsx` - Tooltip and window stats colors
- `page.tsx` - Header, stats cards, section spacing

---

## [1.0.2] - 2026-01-22

### CAPI Companion UI Improvements

Reduced information density and improved visual hierarchy in the AI insights panel.

#### Changes
- **Collapsible Insight Cards:** Insights are now accordion-style; only HIGH priority is expanded by default
- **Visual Hierarchy by Severity:** Added color-coded left borders:
  - HIGH: Red border (`#CC1016`)
  - MEDIUM: Yellow border (`#915907`)
  - LOW: Green border (`#057642`)
- **Removed Redundant Text:** Removed "HIGH/MEDIUM/LOW Priority" text; icon color provides sufficient indication
- **Differentiated Action Links:** "Dismiss" action now uses gray secondary style instead of blue
- **Added Chevron Icons:** Visual indicator for expand/collapse state with rotation animation

#### File Modified
- `src/components/CAPICompanion.tsx` (~50 lines modified)

---

## [1.0.3] - 2026-01-22

### Comprehensive Style Guide Overhaul

Updated `docs/style.md` to align with LinkedIn's actual Hue Web design system CSS patterns.

#### New Sections Added
- **Design Tokens:** CSS variables for spacing, typography, borders, and transitions
- **Button System:** Complete with sizes (small, medium, circle), variants (primary, secondary, tertiary), and all states (hover, active, disabled)
- **Form Components:** Text inputs, checkboxes, toggle switches, and select dropdowns with full state coverage
- **Tabs Component:** Tab container, buttons, icons, and selected states
- **Pagination:** Numeric indicators with current state styling
- **Sticky Headers:** Table headers that stick on scroll (600px+)
- **Accessibility:** Screen reader text class, focus indicators, high contrast mode support
- **Responsive Breakpoints:** Mobile (0), Tablet (600px), Desktop (1024px)
- **Utility Classes:** Display, flexbox, spacing, text, and position utilities

#### Key Improvements
- Changed from hardcoded hex values to CSS variable-based design tokens
- Added transitions with proper durations (100ms, 167ms, 250ms) and easing
- Documented all interactive states (hover, active, focus, disabled)
- Added forced-colors media query for Windows high contrast mode
- Updated Tailwind config with complete token mappings
- Added SVG icon sizing pattern with `data-supported-dps` attribute

#### File Modified
- `docs/style.md` (complete rewrite, ~1125 lines)

---

## [1.0.4] - 2026-01-22

### CAPI Companion Style Guide Alignment

Updated CAPICompanion.tsx to align with the new Hue Web style guide (v1.0.3).

#### Changes
- **Hover states:** Changed from `--border-color` (#E0E0E0) to `--surface-tint` (#F8FAFD) per style guide
- **Transitions:** Added explicit durations (`duration-100`) and easing (`cubic-bezier(0.4,0,0.2,1)`) per style guide tokens
- **CSS variables:** Added `--surface-tint` and `--color-surface-tint` to globals.css

#### Files Modified
- `src/app/globals.css` - Added surface-tint CSS variable
- `src/components/CAPICompanion.tsx` - Updated hover colors and transition timings

---

## [1.1.0] - 2026-01-22

### Conversion Tracking Entry Page

Added a new entry page that replicates the LinkedIn Campaign Manager interface. Users now land on a Conversion Tracking page and can click status badges to access the CAPI Clarity Hub dashboard.

#### New User Flow
1. User lands on Conversion Tracking page (`/`)
2. User clicks "Active" status badge on any conversion row
3. SignalHealthPopup appears with summary metrics
4. User clicks "Learn more" CTA → navigates to `/dashboard`

#### Route Changes
- `src/app/page.tsx` - Now serves as Conversion Tracking entry page
- `src/app/dashboard/page.tsx` - Moved existing dashboard here

#### New Components
- `src/components/Header.tsx` - LinkedIn Campaign Manager header with logo, notifications, profile
- `src/components/Sidebar.tsx` - Collapsible left navigation with "Conversion tracking" highlighted
- `src/components/ConversionTrackingTable.tsx` - Filterable table with search, status/category filters
- `src/components/SignalHealthPopup.tsx` - Popup showing events, match rate, WoW trends, and CTA

#### New Data
- `src/data/conversions.json` - Mock conversion tracking data with signal health metrics

#### New Types (added to `src/types/index.ts`)
- `SignalHealth` - Events, match rate, WoW trends, attribution info
- `Conversion` - Conversion tracking entry with status and signal health

#### Features
- Search conversions by name
- Filter by status (Active/Inactive) and category
- Clickable status badges open signal health popup
- Week-over-week trend indicators (green up, red down arrows)
- Match rate progress bar with 40% target indicator
- Responsive layout with sidebar and main content area

---

## [1.1.1] - 2026-01-22

### SignalHealthPopup Viewport Overflow Fix

Fixed an issue where the SignalHealthPopup would extend beyond the viewport when clicking status badges on rows near the bottom of the table, making the CTA button inaccessible.

#### Changes
- **Smart popup positioning:** Added viewport boundary detection to `handleStatusClick` in `ConversionTrackingTable.tsx`
- **Vertical positioning:** Popup now appears above the badge if there isn't enough room below (based on 320px popup height)
- **Horizontal overflow:** Popup repositions from the right edge if it would overflow horizontally

#### File Modified
- `src/components/ConversionTrackingTable.tsx` - Updated `handleStatusClick` function (lines 28-65)
