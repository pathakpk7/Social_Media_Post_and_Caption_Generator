import * as React from 'react';

export interface BrandKit {
  id: string;
  name: string;
  logo?: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  brandVoice: string;
  website?: string;
  email?: string;
  phone?: string;
  socialHandles: {
    instagram?: string;
    linkedin?: string;
    facebook?: string;
    twitter?: string;
    youtube?: string;
    pinterest?: string;
  };
  businessCategory: string;
  targetAudience: string;
  defaultCTA: string;
  defaultEmojiLevel: string;
  defaultHashtagCount: string;
  preferredCaptionLength: string;
  defaultPosterStyle: string;
  preferredFonts?: {
    heading?: string;
    body?: string;
    accent?: string;
  };
  createdAt: string;
  updatedAt: string;
}

const STORAGE_KEY = 'ai-social-studio-brand-kits';

export const useBrandKit = () => {
  const [brandKits, setBrandKits] = React.useState<BrandKit[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setBrandKits(JSON.parse(saved));
      } catch (error) {
        console.error('Failed to load brand kits:', error);
      }
    }
    setIsLoading(false);
  }, []);

  React.useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(brandKits));
    }
  }, [brandKits, isLoading]);

  const addBrandKit = (brandKit: Omit<BrandKit, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newBrandKit: BrandKit = {
      ...brandKit,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setBrandKits(prev => [newBrandKit, ...prev]);
    return newBrandKit;
  };

  const updateBrandKit = (id: string, updates: Partial<BrandKit>) => {
    setBrandKits(prev => prev.map(kit => 
      kit.id === id 
        ? { ...kit, ...updates, updatedAt: new Date().toISOString() }
        : kit
    ));
  };

  const deleteBrandKit = (id: string) => {
    setBrandKits(prev => prev.filter(kit => kit.id !== id));
  };

  const duplicateBrandKit = (id: string) => {
    const kit = brandKits.find(k => k.id === id);
    if (kit) {
      const newKit: BrandKit = {
        ...kit,
        id: Date.now().toString(),
        name: `${kit.name} (Copy)`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setBrandKits(prev => [newKit, ...prev]);
      return newKit;
    }
  };

  const getBrandKit = (id: string) => {
    return brandKits.find(kit => kit.id === id);
  };

  const searchBrandKits = (query: string) => {
    const lowerQuery = query.toLowerCase();
    return brandKits.filter(kit => 
      kit.name.toLowerCase().includes(lowerQuery) ||
      kit.businessCategory.toLowerCase().includes(lowerQuery)
    );
  };

  const filterByCategory = (category: string) => {
    return brandKits.filter(kit => kit.businessCategory === category);
  };

  const getAllCategories = () => {
    const categories = new Set(brandKits.map(kit => kit.businessCategory));
    return Array.from(categories);
  };

  const exportBrandKit = (id: string) => {
    const kit = getBrandKit(id);
    if (kit) {
      const dataStr = JSON.stringify(kit, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${kit.name.replace(/\s+/g, '-').toLowerCase()}-brand-kit.json`;
      link.click();
      URL.revokeObjectURL(url);
    }
  };

  const importBrandKit = (jsonString: string) => {
    try {
      const imported = JSON.parse(jsonString);
      const newKit: BrandKit = {
        ...imported,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setBrandKits(prev => [newKit, ...prev]);
      return newKit;
    } catch (error) {
      console.error('Failed to import brand kit:', error);
      throw new Error('Invalid brand kit file');
    }
  };

  return {
    brandKits,
    isLoading,
    addBrandKit,
    updateBrandKit,
    deleteBrandKit,
    duplicateBrandKit,
    getBrandKit,
    searchBrandKits,
    filterByCategory,
    getAllCategories,
    exportBrandKit,
    importBrandKit,
  };
};
