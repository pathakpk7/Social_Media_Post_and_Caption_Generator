import * as React from 'react';

export type AssetType = 'caption' | 'poster' | 'campaign' | 'brand-kit' | 'template' | 'prompt';
export type ViewMode = 'grid' | 'list' | 'compact';
export type SortOption = 'newest' | 'oldest' | 'recently-edited' | 'most-used' | 'alphabetical';

export interface Asset {
  id: string;
  type: AssetType;
  title: string;
  content: string;
  thumbnail?: string;
  platform: string;
  prompt?: string;
  brandKitId?: string;
  campaignId?: string;
  tags: string[];
  collectionId?: string;
  isFavorite: boolean;
  useCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Collection {
  id: string;
  name: string;
  icon: string;
  color: string;
  assetCount: number;
  createdAt: string;
}

const STORAGE_KEY_ASSETS = 'ai-social-studio-assets';
const STORAGE_KEY_COLLECTIONS = 'ai-social-studio-collections';

const INITIAL_SAMPLE_ASSETS: Asset[] = [
  {
    id: 'sample-1',
    type: 'caption',
    title: 'Product Launch Instagram Copy',
    content: "🚀 Big news! Our revolutionary AI Social Studio is officially live. Streamline your content creation in seconds. #AI #Marketing #SaaS #SocialMedia",
    platform: 'Instagram',
    tags: ['Launch', 'AI', 'Promo'],
    isFavorite: true,
    useCount: 12,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'sample-2',
    type: 'poster',
    title: 'Tech Announcement Poster Graphic',
    content: 'Tech startup announcement banner graphic',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    platform: 'Instagram',
    tags: ['Graphic', 'Poster', 'Tech'],
    isFavorite: false,
    useCount: 5,
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: 'sample-3',
    type: 'campaign',
    title: 'Summer Sale Multi-Channel Campaign',
    content: '🔥 Summer Mega Deal! Get 50% off all annual plans with code SUMMER50. Upgrade your content workflow today.',
    platform: 'LinkedIn',
    tags: ['Campaign', 'Sale', 'Summer'],
    isFavorite: true,
    useCount: 8,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

const INITIAL_SAMPLE_COLLECTIONS: Collection[] = [
  {
    id: 'col-1',
    name: 'Product Launches',
    icon: '🚀',
    color: '#6366F1',
    assetCount: 1,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'col-2',
    name: 'Social Campaigns',
    icon: '🔥',
    color: '#EC4899',
    assetCount: 2,
    createdAt: new Date().toISOString(),
  }
];

export const useContentLibrary = () => {
  const [assets, setAssets] = React.useState<Asset[]>([]);
  const [collections, setCollections] = React.useState<Collection[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const savedAssets = localStorage.getItem(STORAGE_KEY_ASSETS);
    const savedCollections = localStorage.getItem(STORAGE_KEY_COLLECTIONS);
    
    if (savedAssets && savedAssets !== '[]') {
      try {
        setAssets(JSON.parse(savedAssets));
      } catch (error) {
        setAssets(INITIAL_SAMPLE_ASSETS);
      }
    } else {
      setAssets(INITIAL_SAMPLE_ASSETS);
    }

    if (savedCollections && savedCollections !== '[]') {
      try {
        setCollections(JSON.parse(savedCollections));
      } catch (error) {
        setCollections(INITIAL_SAMPLE_COLLECTIONS);
      }
    } else {
      setCollections(INITIAL_SAMPLE_COLLECTIONS);
    }
    setIsLoading(false);
  }, []);

  React.useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(STORAGE_KEY_ASSETS, JSON.stringify(assets));
      localStorage.setItem(STORAGE_KEY_COLLECTIONS, JSON.stringify(collections));
    }
  }, [assets, collections, isLoading]);

  const addAsset = (asset: Omit<Asset, 'id' | 'useCount' | 'createdAt' | 'updatedAt'>) => {
    const newAsset: Asset = {
      ...asset,
      id: Date.now().toString(),
      useCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setAssets(prev => [newAsset, ...prev]);
    
    if (asset.collectionId) {
      setCollections(prev => prev.map(col => 
        col.id === asset.collectionId 
          ? { ...col, assetCount: col.assetCount + 1 }
          : col
      ));
    }
    
    return newAsset;
  };

  const updateAsset = (id: string, updates: Partial<Asset>) => {
    setAssets(prev => prev.map(asset => 
      asset.id === id 
        ? { ...asset, ...updates, updatedAt: new Date().toISOString() }
        : asset
    ));
  };

  const deleteAsset = (id: string) => {
    const asset = assets.find(a => a.id === id);
    setAssets(prev => prev.filter(asset => asset.id !== id));
    
    if (asset?.collectionId) {
      setCollections(prev => prev.map(col => 
        col.id === asset.collectionId 
          ? { ...col, assetCount: Math.max(0, col.assetCount - 1) }
          : col
      ));
    }
  };

  const duplicateAsset = (id: string) => {
    const asset = assets.find(a => a.id === id);
    if (asset) {
      const newAsset: Asset = {
        ...asset,
        id: Date.now().toString(),
        title: `${asset.title} (Copy)`,
        useCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setAssets(prev => [newAsset, ...prev]);
      
      if (asset.collectionId) {
        setCollections(prev => prev.map(col => 
          col.id === asset.collectionId 
            ? { ...col, assetCount: col.assetCount + 1 }
            : col
        ));
      }
      
      return newAsset;
    }
  };

  const toggleFavorite = (id: string) => {
    setAssets(prev => prev.map(asset => 
      asset.id === id 
        ? { ...asset, isFavorite: !asset.isFavorite, updatedAt: new Date().toISOString() }
        : asset
    ));
  };

  const incrementUseCount = (id: string) => {
    setAssets(prev => prev.map(asset => 
      asset.id === id 
        ? { ...asset, useCount: asset.useCount + 1, updatedAt: new Date().toISOString() }
        : asset
    ));
  };

  const moveAsset = (id: string, collectionId: string | undefined) => {
    const asset = assets.find(a => a.id === id);
    if (!asset) return;

    if (asset.collectionId) {
      setCollections(prev => prev.map(col => 
        col.id === asset.collectionId 
          ? { ...col, assetCount: Math.max(0, col.assetCount - 1) }
          : col
      ));
    }

    updateAsset(id, { collectionId });

    if (collectionId) {
      setCollections(prev => prev.map(col => 
        col.id === collectionId 
          ? { ...col, assetCount: col.assetCount + 1 }
          : col
      ));
    }
  };

  const addCollection = (collection: Omit<Collection, 'id' | 'assetCount' | 'createdAt'>) => {
    const newCollection: Collection = {
      ...collection,
      id: Date.now().toString(),
      assetCount: 0,
      createdAt: new Date().toISOString(),
    };
    setCollections(prev => [newCollection, ...prev]);
    return newCollection;
  };

  const updateCollection = (id: string, updates: Partial<Collection>) => {
    setCollections(prev => prev.map(col => 
      col.id === id 
        ? { ...col, ...updates }
        : col
    ));
  };

  const deleteCollection = (id: string) => {
    setCollections(prev => prev.filter(col => col.id !== id));
    setAssets(prev => prev.map(asset => 
      asset.collectionId === id 
        ? { ...asset, collectionId: undefined }
        : asset
    ));
  };

  const searchAssets = (query: string) => {
    const lowerQuery = query.toLowerCase();
    return assets.filter(asset => 
      asset.title.toLowerCase().includes(lowerQuery) ||
      asset.content.toLowerCase().includes(lowerQuery) ||
      asset.prompt?.toLowerCase().includes(lowerQuery) ||
      asset.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    );
  };

  const filterByType = (type: AssetType) => {
    return assets.filter(asset => asset.type === type);
  };

  const filterByPlatform = (platform: string) => {
    return assets.filter(asset => asset.platform === platform);
  };

  const filterByCollection = (collectionId: string) => {
    return assets.filter(asset => asset.collectionId === collectionId);
  };

  const filterByFavorites = () => {
    return assets.filter(asset => asset.isFavorite);
  };

  const filterByTag = (tag: string) => {
    return assets.filter(asset => asset.tags.includes(tag));
  };

  const filterByDateRange = (startDate: Date, endDate: Date) => {
    return assets.filter(asset => {
      const date = new Date(asset.createdAt);
      return date >= startDate && date <= endDate;
    });
  };

  const sortAssets = (assetsToSort: Asset[], sortBy: SortOption) => {
    const sorted = [...assetsToSort];
    switch (sortBy) {
      case 'newest':
        return sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      case 'oldest':
        return sorted.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      case 'recently-edited':
        return sorted.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
      case 'most-used':
        return sorted.sort((a, b) => b.useCount - a.useCount);
      case 'alphabetical':
        return sorted.sort((a, b) => a.title.localeCompare(b.title));
      default:
        return sorted;
    }
  };

  const getFavorites = () => {
    return assets.filter(asset => asset.isFavorite);
  };

  const getRecent = (limit: number = 10) => {
    return sortAssets(assets, 'newest').slice(0, limit);
  };

  const getAllTags = () => {
    const tagSet = new Set<string>();
    assets.forEach(asset => asset.tags.forEach(tag => tagSet.add(tag)));
    return Array.from(tagSet);
  };

  const getAllPlatforms = () => {
    const platformSet = new Set<string>();
    assets.forEach(asset => platformSet.add(asset.platform));
    return Array.from(platformSet);
  };

  const exportAsset = (id: string) => {
    const asset = assets.find(a => a.id === id);
    if (asset) {
      const dataStr = JSON.stringify(asset, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${asset.title.replace(/\s+/g, '-').toLowerCase()}-asset.json`;
      link.click();
      URL.revokeObjectURL(url);
    }
  };

  const exportAssets = (ids: string[]) => {
    const selectedAssets = assets.filter(a => ids.includes(a.id));
    const dataStr = JSON.stringify(selectedAssets, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `assets-export-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const deleteAssets = (ids: string[]) => {
    const deletedAssets = assets.filter(a => ids.includes(a.id));
    setAssets(prev => prev.filter(asset => !ids.includes(asset.id)));
    
    deletedAssets.forEach(asset => {
      if (asset.collectionId) {
        setCollections(prev => prev.map(col => 
          col.id === asset.collectionId 
            ? { ...col, assetCount: Math.max(0, col.assetCount - 1) }
            : col
        ));
      }
    });
  };

  return {
    assets,
    collections,
    isLoading,
    addAsset,
    updateAsset,
    deleteAsset,
    duplicateAsset,
    toggleFavorite,
    incrementUseCount,
    moveAsset,
    addCollection,
    updateCollection,
    deleteCollection,
    searchAssets,
    filterByType,
    filterByPlatform,
    filterByCollection,
    filterByFavorites,
    filterByTag,
    filterByDateRange,
    sortAssets,
    getFavorites,
    getRecent,
    getAllTags,
    getAllPlatforms,
    exportAsset,
    exportAssets,
    deleteAssets,
  };
};
