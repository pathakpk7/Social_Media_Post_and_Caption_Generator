import * as React from 'react';
import type { BrandKit } from './use-brand-kit';

export type CampaignStatus = 'draft' | 'active' | 'completed' | 'archived';

export interface Campaign {
  id: string;
  name: string;
  description: string;
  brandKitId?: string;
  brandKit?: BrandKit;
  platform: string;
  objective: string;
  launchDate?: string;
  targetAudience: string;
  status: CampaignStatus;
  generatedAssets: {
    captions: number;
    posters: number;
    total: number;
  };
  createdAt: string;
  updatedAt: string;
}

const STORAGE_KEY = 'ai-social-studio-campaigns';

export const useCampaigns = () => {
  const [campaigns, setCampaigns] = React.useState<Campaign[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setCampaigns(JSON.parse(saved));
      } catch (error) {
        console.error('Failed to load campaigns:', error);
      }
    }
    setIsLoading(false);
  }, []);

  React.useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(campaigns));
    }
  }, [campaigns, isLoading]);

  const addCampaign = (campaign: Omit<Campaign, 'id' | 'createdAt' | 'updatedAt' | 'generatedAssets'>) => {
    const newCampaign: Campaign = {
      ...campaign,
      id: Date.now().toString(),
      generatedAssets: {
        captions: 0,
        posters: 0,
        total: 0,
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setCampaigns(prev => [newCampaign, ...prev]);
    return newCampaign;
  };

  const updateCampaign = (id: string, updates: Partial<Campaign>) => {
    setCampaigns(prev => prev.map(campaign => 
      campaign.id === id 
        ? { ...campaign, ...updates, updatedAt: new Date().toISOString() }
        : campaign
    ));
  };

  const deleteCampaign = (id: string) => {
    setCampaigns(prev => prev.filter(campaign => campaign.id !== id));
  };

  const duplicateCampaign = (id: string) => {
    const campaign = campaigns.find(c => c.id === id);
    if (campaign) {
      const newCampaign: Campaign = {
        ...campaign,
        id: Date.now().toString(),
        name: `${campaign.name} (Copy)`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        generatedAssets: {
          captions: 0,
          posters: 0,
          total: 0,
        },
      };
      setCampaigns(prev => [newCampaign, ...prev]);
      return newCampaign;
    }
  };

  const archiveCampaign = (id: string) => {
    updateCampaign(id, { status: 'archived' });
  };

  const activateCampaign = (id: string) => {
    updateCampaign(id, { status: 'active' });
  };

  const completeCampaign = (id: string) => {
    updateCampaign(id, { status: 'completed' });
  };

  const incrementAssetCount = (id: string, type: 'caption' | 'poster') => {
    setCampaigns(prev => prev.map(campaign => {
      if (campaign.id === id) {
        const updatedAssets = { ...campaign.generatedAssets };
        if (type === 'caption') {
          updatedAssets.captions += 1;
        } else {
          updatedAssets.posters += 1;
        }
        updatedAssets.total = updatedAssets.captions + updatedAssets.posters;
        return {
          ...campaign,
          generatedAssets: updatedAssets,
          updatedAt: new Date().toISOString(),
        };
      }
      return campaign;
    }));
  };

  const getCampaign = (id: string) => {
    return campaigns.find(campaign => campaign.id === id);
  };

  const searchCampaigns = (query: string) => {
    const lowerQuery = query.toLowerCase();
    return campaigns.filter(campaign => 
      campaign.name.toLowerCase().includes(lowerQuery) ||
      campaign.description.toLowerCase().includes(lowerQuery) ||
      campaign.objective.toLowerCase().includes(lowerQuery)
    );
  };

  const filterByStatus = (status: CampaignStatus) => {
    return campaigns.filter(campaign => campaign.status === status);
  };

  const filterByPlatform = (platform: string) => {
    return campaigns.filter(campaign => campaign.platform === platform);
  };

  const filterByBrandKit = (brandKitId: string) => {
    return campaigns.filter(campaign => campaign.brandKitId === brandKitId);
  };

  const getActiveCampaigns = () => {
    return campaigns.filter(campaign => campaign.status === 'active');
  };

  const getDraftCampaigns = () => {
    return campaigns.filter(campaign => campaign.status === 'draft');
  };

  const getAllStatuses = (): CampaignStatus[] => {
    return ['draft', 'active', 'completed', 'archived'];
  };

  const getAllPlatforms = () => {
    const platforms = new Set(campaigns.map(c => c.platform));
    return Array.from(platforms);
  };

  const exportCampaign = (id: string) => {
    const campaign = getCampaign(id);
    if (campaign) {
      const dataStr = JSON.stringify(campaign, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${campaign.name.replace(/\s+/g, '-').toLowerCase()}-campaign.json`;
      link.click();
      URL.revokeObjectURL(url);
    }
  };

  const importCampaign = (jsonString: string) => {
    try {
      const imported = JSON.parse(jsonString);
      const newCampaign: Campaign = {
        ...imported,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setCampaigns(prev => [newCampaign, ...prev]);
      return newCampaign;
    } catch (error) {
      console.error('Failed to import campaign:', error);
      throw new Error('Invalid campaign file');
    }
  };

  return {
    campaigns,
    isLoading,
    addCampaign,
    updateCampaign,
    deleteCampaign,
    duplicateCampaign,
    archiveCampaign,
    activateCampaign,
    completeCampaign,
    incrementAssetCount,
    getCampaign,
    searchCampaigns,
    filterByStatus,
    filterByPlatform,
    filterByBrandKit,
    getActiveCampaigns,
    getDraftCampaigns,
    getAllStatuses,
    getAllPlatforms,
    exportCampaign,
    importCampaign,
  };
};
