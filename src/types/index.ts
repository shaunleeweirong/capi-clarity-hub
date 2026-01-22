// Account Summary Types
export interface MatchRateTrendPoint {
  date: string;
  matchRate: number;
}

export interface IdentifierPerformance {
  key: string;
  matchRate: number;
  status: 'Healthy' | 'Critical';
}

export interface L30DSummary {
  totalStreamed: number;
  totalMatched: number;
  globalMatchRate: number;
  status: 'Healthy' | 'Critical';
}

export interface AccountSummary {
  accountName: string;
  advertiserId: string;
  geoRegion: string;
  healthScore: number;
  l30dSummary: L30DSummary;
  matchRateTrend: MatchRateTrendPoint[];
  identifierPerformance: IdentifierPerformance[];
}

// Conversion Performance Types
export interface ConversionPerformance {
  conversionId: string;
  name: string;
  partner: string;
  type: string;
  totalStreamed: number;
  totalMatched: number;
  matchRate: number;
  status: 'Healthy' | 'Critical';
}

// Key Health Types
export interface KeyPercentage {
  key: string;
  percentage: number;
}

export interface KeyHealth {
  streamedInput: KeyPercentage[];
  matchedOutput: KeyPercentage[];
}

// Attribution Window Types
export interface DistributionItem {
  label: string;
  value: number;
  color: string;
}

export interface GlobalStats {
  totalMatched: number;
  percentOutsideClickWindow: number;
  percentOutsideViewWindow: number;
}

export interface AttributionWindow {
  globalStats: GlobalStats;
  distribution: DistributionItem[];
}

// AI Insights Types
export type InsightType = 'OPPORTUNITY' | 'ANOMALY' | 'INFO';
export type Severity = 'HIGH' | 'MEDIUM' | 'LOW';

export interface AIInsight {
  id: number;
  type: InsightType;
  severity: Severity;
  title: string;
  description: string;
  action: string;
}

export interface AIInsightsData {
  summary: string;
  insights: AIInsight[];
}

// Conversion Tracking Types
export interface SignalHealth {
  events: number;
  eventsWoW: number;
  matchRate: number;
  matchRateWoW: number;
  attributedAdSets: number;
  lastSeen: string;
}

export interface Conversion {
  id: string;
  name: string;
  status: 'Active' | 'Inactive';
  dataSource: string | null;
  category: string;
  adSetsSelected: number;
  value: number;
  date: string;
  signalHealth: SignalHealth;
}
