import * as React from 'react';

export type DateRange = 'today' | '7days' | '30days' | '90days' | 'custom';

export interface AnalyticsData {
  overview: {
    totalGenerations: number;
    captionGenerations: number;
    posterGenerations: number;
    campaignsCreated: number;
    brandKits: number;
    templatesUsed: number;
    savedAssets: number;
    favoriteAssets: number;
    avgGenerationTime: number;
    storageUsed: string;
  };
  dailyGenerations: Array<{ date: string; count: number }>;
  platformUsage: Array<{ platform: string; count: number }>;
  contentTypeDistribution: Array<{ type: string; count: number }>;
  weeklyActivity: Array<{ day: string; count: number }>;
  insights: Array<{
    id: string;
    title: string;
    description: string;
    type: 'trend' | 'insight' | 'recommendation';
    icon: string;
  }>;
  recentActivity: Array<{
    id: string;
    type: string;
    description: string;
    timestamp: string;
  }>;
  platformBreakdown: Array<{
    platform: string;
    usage: number;
    avgCaptionLength: number;
    mostCommonTone: string;
    mostUsedHashtags: string[];
  }>;
  topPrompts: Array<{
    id: string;
    prompt: string;
    reuseCount: number;
    isFavorite: boolean;
    rating?: number;
  }>;
  recommendations: Array<{
    id: string;
    title: string;
    description: string;
    priority: 'high' | 'medium' | 'low';
  }>;
}

// Mock data adapter - can be replaced with real API calls
const generateMockData = (dateRange: DateRange): AnalyticsData => {
  const now = new Date();
  const days = dateRange === 'today' ? 1 : dateRange === '7days' ? 7 : dateRange === '30days' ? 30 : 90;
  
  const dailyGenerations = Array.from({ length: days }, (_, i) => {
    const date = new Date(now);
    date.setDate(date.getDate() - (days - 1 - i));
    return {
      date: date.toISOString().split('T')[0],
      count: Math.floor(Math.random() * 20) + 5,
    };
  });

  const platformUsage = [
    { platform: 'instagram', count: Math.floor(Math.random() * 100) + 50 },
    { platform: 'linkedin', count: Math.floor(Math.random() * 80) + 30 },
    { platform: 'facebook', count: Math.floor(Math.random() * 60) + 20 },
    { platform: 'twitter', count: Math.floor(Math.random() * 40) + 10 },
    { platform: 'youtube', count: Math.floor(Math.random() * 30) + 5 },
  ];

  const contentTypeDistribution = [
    { type: 'caption', count: Math.floor(Math.random() * 200) + 100 },
    { type: 'poster', count: Math.floor(Math.random() * 150) + 80 },
    { type: 'campaign', count: Math.floor(Math.random() * 50) + 20 },
    { type: 'template', count: Math.floor(Math.random() * 30) + 10 },
  ];

  const weeklyActivity = [
    { day: 'Mon', count: Math.floor(Math.random() * 30) + 10 },
    { day: 'Tue', count: Math.floor(Math.random() * 30) + 10 },
    { day: 'Wed', count: Math.floor(Math.random() * 30) + 10 },
    { day: 'Thu', count: Math.floor(Math.random() * 30) + 10 },
    { day: 'Fri', count: Math.floor(Math.random() * 30) + 10 },
    { day: 'Sat', count: Math.floor(Math.random() * 20) + 5 },
    { day: 'Sun', count: Math.floor(Math.random() * 20) + 5 },
  ];

  const insights = [
    {
      id: '1',
      title: 'Instagram is your top platform',
      description: 'You generate 45% more content for Instagram than any other platform',
      type: 'insight' as const,
      icon: '📸',
    },
    {
      id: '2',
      title: 'Professional tone performs best',
      description: 'Captions with professional tone receive 30% more engagement',
      type: 'trend' as const,
      icon: '📊',
    },
    {
      id: '3',
      title: 'Poster generation increased',
      description: 'Poster generation is up 25% compared to last period',
      type: 'trend' as const,
      icon: '📈',
    },
    {
      id: '4',
      title: 'Try shorter captions',
      description: 'Instagram captions under 150 characters perform better',
      type: 'recommendation' as const,
      icon: '💡',
    },
  ];

  const recentActivity = [
    {
      id: '1',
      type: 'caption',
      description: 'Generated caption for Instagram',
      timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    },
    {
      id: '2',
      type: 'poster',
      description: 'Created poster for LinkedIn',
      timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    },
    {
      id: '3',
      type: 'campaign',
      description: 'Published Summer Sale campaign',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    },
    {
      id: '4',
      type: 'brand-kit',
      description: 'Updated Brand Kit Alpha',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    },
    {
      id: '5',
      type: 'template',
      description: 'Saved new template',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    },
  ];

  const platformBreakdown = platformUsage.map(p => ({
    platform: p.platform,
    usage: p.count,
    avgCaptionLength: Math.floor(Math.random() * 200) + 100,
    mostCommonTone: ['professional', 'casual', 'funny', 'inspiring'][Math.floor(Math.random() * 4)],
    mostUsedHashtags: ['#marketing', '#business', '#growth'].slice(0, Math.floor(Math.random() * 3) + 1),
  }));

  const topPrompts = [
    {
      id: '1',
      prompt: 'Create a professional Instagram post about our new product launch',
      reuseCount: 15,
      isFavorite: true,
      rating: 4.8,
    },
    {
      id: '2',
      prompt: 'Generate a LinkedIn article about industry trends',
      reuseCount: 12,
      isFavorite: false,
      rating: 4.5,
    },
    {
      id: '3',
      prompt: 'Create a funny Twitter thread about remote work',
      reuseCount: 8,
      isFavorite: true,
      rating: 4.2,
    },
  ];

  const recommendations = [
    {
      id: '1',
      title: 'Optimize for LinkedIn',
      description: 'LinkedIn posts with professional tone perform 40% better',
      priority: 'high' as const,
    },
    {
      id: '2',
      title: 'Use more hashtags',
      description: 'Instagram posts with 5-10 hashtags get more reach',
      priority: 'medium' as const,
    },
    {
      id: '3',
      title: 'Try video content',
      description: 'Video posts are trending across all platforms',
      priority: 'low' as const,
    },
  ];

  const totalGenerations = dailyGenerations.reduce((sum, d) => sum + d.count, 0);

  return {
    overview: {
      totalGenerations,
      captionGenerations: Math.floor(totalGenerations * 0.6),
      posterGenerations: Math.floor(totalGenerations * 0.4),
      campaignsCreated: Math.floor(Math.random() * 10) + 5,
      brandKits: Math.floor(Math.random() * 5) + 2,
      templatesUsed: Math.floor(Math.random() * 20) + 10,
      savedAssets: Math.floor(Math.random() * 100) + 50,
      favoriteAssets: Math.floor(Math.random() * 30) + 10,
      avgGenerationTime: Math.floor(Math.random() * 5) + 2,
      storageUsed: `${Math.floor(Math.random() * 500) + 100} MB`,
    },
    dailyGenerations,
    platformUsage,
    contentTypeDistribution,
    weeklyActivity,
    insights,
    recentActivity,
    platformBreakdown,
    topPrompts,
    recommendations,
  };
};

export const useAnalytics = (dateRange: DateRange = '30days') => {
  const [data, setData] = React.useState<AnalyticsData | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setData(generateMockData(dateRange));
      setIsLoading(false);
    }, 500);
  }, [dateRange]);

  const exportData = (format: 'json' | 'csv') => {
    if (!data) return;

    if (format === 'json') {
      const dataStr = JSON.stringify(data, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `analytics-${dateRange}-${Date.now()}.json`;
      link.click();
      URL.revokeObjectURL(url);
    } else if (format === 'csv') {
      const csv = [
        'Date,Generations',
        ...data.dailyGenerations.map(d => `${d.date},${d.count}`),
      ].join('\n');
      const dataBlob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `analytics-${dateRange}-${Date.now()}.csv`;
      link.click();
      URL.revokeObjectURL(url);
    }
  };

  return {
    data,
    isLoading,
    exportData,
  };
};
