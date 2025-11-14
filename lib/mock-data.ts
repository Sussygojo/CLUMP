export interface Competitor {
  id: string;
  name: string;
  logo: string;
  website: string;
  category: string[];
  status: 'active' | 'paused';
  lastUpdated: string;
}

export interface CompetitorUpdate {
  id: string;
  competitorId: string;
  competitorName: string;
  type: 'pricing' | 'campaign' | 'release' | 'announcement';
  title: string;
  description: string;
  date: string;
  severity: 'high' | 'medium' | 'low';
  url?: string;
}

export interface TrendData {
  date: string;
  updates: number;
  highImpact: number;
}

export const mockCompetitors: Competitor[] = [
  {
    id: '1',
    name: 'TechCorp Analytics',
    logo: 'TC',
    website: 'https://techcorp.example.com',
    category: ['SaaS', 'Analytics', 'Enterprise'],
    status: 'active',
    lastUpdated: '2025-11-14T10:30:00Z',
  },
  {
    id: '2',
    name: 'DataFlow Pro',
    logo: 'DF',
    website: 'https://dataflow.example.com',
    category: ['Data Platform', 'B2B'],
    status: 'active',
    lastUpdated: '2025-11-13T15:20:00Z',
  },
  {
    id: '3',
    name: 'CloudMetrics Inc',
    logo: 'CM',
    website: 'https://cloudmetrics.example.com',
    category: ['Cloud', 'Monitoring'],
    status: 'active',
    lastUpdated: '2025-11-14T08:45:00Z',
  },
  {
    id: '4',
    name: 'InsightHub',
    logo: 'IH',
    website: 'https://insighthub.example.com',
    category: ['Analytics', 'Marketing'],
    status: 'paused',
    lastUpdated: '2025-11-10T12:00:00Z',
  },
];

export const mockUpdates: CompetitorUpdate[] = [
  {
    id: '1',
    competitorId: '1',
    competitorName: 'TechCorp Analytics',
    type: 'pricing',
    title: 'New Enterprise Pricing Tier Launched',
    description: 'TechCorp introduced a new enterprise tier at $499/mo with advanced analytics features and dedicated support.',
    date: '2025-11-14T10:30:00Z',
    severity: 'high',
    url: 'https://techcorp.example.com/pricing',
  },
  {
    id: '2',
    competitorId: '2',
    competitorName: 'DataFlow Pro',
    type: 'release',
    title: 'AI-Powered Data Pipeline Released',
    description: 'Major product update featuring machine learning capabilities for automated data transformation.',
    date: '2025-11-13T15:20:00Z',
    severity: 'high',
    url: 'https://dataflow.example.com/blog/ai-pipeline',
  },
  {
    id: '3',
    competitorId: '3',
    competitorName: 'CloudMetrics Inc',
    type: 'campaign',
    title: 'Black Friday Campaign Launched',
    description: '40% off annual plans promotion running through November. Heavy social media push detected.',
    date: '2025-11-14T08:45:00Z',
    severity: 'medium',
    url: 'https://cloudmetrics.example.com/promo',
  },
  {
    id: '4',
    competitorId: '1',
    competitorName: 'TechCorp Analytics',
    type: 'announcement',
    title: 'Partnership with Microsoft Azure',
    description: 'Strategic partnership announced for enhanced cloud integration and marketplace presence.',
    date: '2025-11-12T14:00:00Z',
    severity: 'high',
  },
  {
    id: '5',
    competitorId: '2',
    competitorName: 'DataFlow Pro',
    type: 'campaign',
    title: 'Webinar Series on Data Governance',
    description: 'Launched 4-week educational webinar series targeting enterprise customers.',
    date: '2025-11-11T09:30:00Z',
    severity: 'low',
  },
  {
    id: '6',
    competitorId: '3',
    competitorName: 'CloudMetrics Inc',
    type: 'release',
    title: 'Mobile App Update v3.2',
    description: 'New mobile dashboard features with real-time alerts and improved UI.',
    date: '2025-11-10T16:15:00Z',
    severity: 'low',
  },
  {
    id: '7',
    competitorId: '1',
    competitorName: 'TechCorp Analytics',
    type: 'pricing',
    title: 'Startup Plan Price Reduction',
    description: 'Reduced starter tier from $99 to $79/mo to compete more aggressively in SMB market.',
    date: '2025-11-09T11:00:00Z',
    severity: 'medium',
  },
  {
    id: '8',
    competitorId: '2',
    competitorName: 'DataFlow Pro',
    type: 'announcement',
    title: 'Series C Funding Announcement',
    description: 'Raised $50M Series C led by Sequoia Capital for product expansion.',
    date: '2025-11-08T13:20:00Z',
    severity: 'high',
  },
];

export const mockTrendData: TrendData[] = [
  { date: '2025-11-08', updates: 3, highImpact: 1 },
  { date: '2025-11-09', updates: 2, highImpact: 0 },
  { date: '2025-11-10', updates: 2, highImpact: 0 },
  { date: '2025-11-11', updates: 4, highImpact: 1 },
  { date: '2025-11-12', updates: 5, highImpact: 2 },
  { date: '2025-11-13', updates: 3, highImpact: 1 },
  { date: '2025-11-14', updates: 6, highImpact: 3 },
];

export const mockNotifications: CompetitorUpdate[] = mockUpdates.filter(
  (update) => update.severity === 'high' || update.severity === 'medium'
);

export const mockCompetitorTimeline = (competitorId: string): CompetitorUpdate[] => {
  return mockUpdates.filter((update) => update.competitorId === competitorId);
};
