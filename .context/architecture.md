# CAPI Clarity Hub - Architecture

## Overview

CAPI Clarity Hub is an AI-powered dashboard for LinkedIn CAPI (Conversions API) troubleshooting with gamification elements. It visualizes L30D data snapshots to help advertisers understand their signal health.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4
- **Charts:** Recharts
- **Language:** TypeScript

## Project Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout with metadata
│   ├── page.tsx          # Conversion Tracking entry page (LinkedIn CM style)
│   ├── dashboard/
│   │   └── page.tsx      # CAPI Clarity Hub dashboard
│   └── globals.css       # Global styles & CSS variables
├── components/
│   ├── Header.tsx        # LinkedIn Campaign Manager header
│   ├── Sidebar.tsx       # Left navigation menu (CM style)
│   ├── ConversionTrackingTable.tsx # Conversion list with clickable status
│   ├── SignalHealthPopup.tsx # Popup with signal health metrics + CTA
│   ├── HealthScore.tsx   # Gamified health score display
│   ├── CAPICompanion.tsx # AI insight panel
│   ├── ConversionTable.tsx # Sortable conversion data table
│   └── charts/
│       ├── MatchRateTrend.tsx      # L30D trend line chart
│       ├── IdentifierPerformance.tsx # Horizontal bar chart
│       ├── KeyDistribution.tsx     # Streamed vs Matched bars
│       └── LatencyPie.tsx          # Attribution window donut
├── data/
│   ├── conversions.json          # Conversion tracking data with signal health
│   ├── accountSummary.json       # Account & match rate data
│   ├── conversionPerformance.json # Conversion rules data
│   ├── keyHealth.json            # Key streaming/matching data
│   ├── attributionWindow.json    # Latency distribution data
│   └── aiInsights.json           # Simulated AI recommendations
└── types/
    └── index.ts          # TypeScript interfaces
```

## User Flow

1. User lands on Conversion Tracking page (`/`) - LinkedIn Campaign Manager style
2. User clicks "Active" status badge on any conversion row
3. SignalHealthPopup appears with summary metrics (events, match rate, WoW trends)
4. User clicks "Learn more" CTA → navigates to CAPI Clarity Hub dashboard (`/dashboard`)

## Data Flow

1. **Mock Data Layer:** JSON files in `src/data/` simulate API responses
2. **Type Safety:** All data typed via interfaces in `src/types/`
3. **Server Components:** Main page imports data statically
4. **Client Components:** Charts and interactive elements marked with 'use client'

## Component Architecture

### Entry Page Components

#### Header
- LinkedIn Ads | Campaign Manager logo
- Notification bell with count badge
- Help icon and profile avatar

#### Sidebar
- Collapsible navigation sections
- "Measurement > Conversion tracking" highlighted as active
- Sections: Overview, Plan, Advertise, Test, Measurement, Data, etc.

#### ConversionTrackingTable
- Search, status filter, category filter
- Sortable columns (Name, Status, Data Source, Category, Ad Sets, Value, Date)
- Clickable status badges trigger SignalHealthPopup

#### SignalHealthPopup
- Displays: Events (with WoW trend), Match Rate (with WoW trend)
- Progress bar showing match rate vs 40% target
- Attribution info (ad sets, last seen time)
- CTA button → navigates to `/dashboard`

### Dashboard Components

### HealthScore
- Displays 0-100 score with circular progress indicator
- Color-coded based on 40% match rate threshold
- Shows gamified "Level" (1-10) based on score

### CAPICompanion
- Chat-like AI panel displaying insights
- Severity indicators (HIGH/MEDIUM/LOW)
- Type badges (OPPORTUNITY/ANOMALY/INFO)

### Charts (Recharts)
- `MatchRateTrend`: Line chart with 40% threshold line
- `IdentifierPerformance`: Horizontal bars sorted by match rate
- `KeyDistribution`: Grouped bars comparing streamed vs matched
- `LatencyPie`: Donut chart showing attribution window distribution

### ConversionTable
- Sortable columns (name, partner, type, streamed, matched, rate)
- Status badges (Healthy/Critical)
- Responsive design

## Styling

### LinkedIn Warm Palette (CSS Variables)
- `--linkedin-blue`: #0A66C2 (Primary)
- `--success-green`: #10B981 (Healthy)
- `--critical-red`: #EF4444 (Critical)
- `--warning-yellow`: #F59E0B (Warning)

### Design Principles
- White cards with subtle shadows
- Rounded corners (rounded-2xl)
- Gray-100 borders for separation
- Consistent padding (p-6)

## Key Metrics

- **Global Match Rate:** % of events successfully matched to LinkedIn members
- **Health Score:** 0-100 based on match rate, key completeness, latency
- **40% Threshold:** Industry standard for "healthy" match rate
