import * as React from 'react';

export interface SavedPrompt {
  id: string;
  title: string;
  content: string;
  platform?: string;
  tags: string[];
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
}

const STORAGE_KEY = 'ai-social-studio-prompts';

export const usePromptLibrary = () => {
  const [prompts, setPrompts] = React.useState<SavedPrompt[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  // Load prompts from localStorage on mount
  React.useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setPrompts(JSON.parse(saved));
      } catch (error) {
        console.error('Failed to load prompts:', error);
      }
    }
    setIsLoading(false);
  }, []);

  // Save prompts to localStorage whenever they change
  React.useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prompts));
    }
  }, [prompts, isLoading]);

  const addPrompt = (title: string, content: string, platform?: string, tags: string[] = []) => {
    const newPrompt: SavedPrompt = {
      id: Date.now().toString(),
      title,
      content,
      platform,
      tags,
      isFavorite: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setPrompts(prev => [newPrompt, ...prev]);
    return newPrompt;
  };

  const updatePrompt = (id: string, updates: Partial<SavedPrompt>) => {
    setPrompts(prev => prev.map(prompt => 
      prompt.id === id 
        ? { ...prompt, ...updates, updatedAt: new Date().toISOString() }
        : prompt
    ));
  };

  const deletePrompt = (id: string) => {
    setPrompts(prev => prev.filter(prompt => prompt.id !== id));
  };

  const duplicatePrompt = (id: string) => {
    const prompt = prompts.find(p => p.id === id);
    if (prompt) {
      const newPrompt: SavedPrompt = {
        ...prompt,
        id: Date.now().toString(),
        title: `${prompt.title} (Copy)`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setPrompts(prev => [newPrompt, ...prev]);
      return newPrompt;
    }
  };

  const toggleFavorite = (id: string) => {
    setPrompts(prev => prev.map(prompt => 
      prompt.id === id 
        ? { ...prompt, isFavorite: !prompt.isFavorite, updatedAt: new Date().toISOString() }
        : prompt
    ));
  };

  const searchPrompts = (query: string) => {
    const lowerQuery = query.toLowerCase();
    return prompts.filter(prompt => 
      prompt.title.toLowerCase().includes(lowerQuery) ||
      prompt.content.toLowerCase().includes(lowerQuery) ||
      prompt.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
    );
  };

  const filterByTag = (tag: string) => {
    return prompts.filter(prompt => prompt.tags.includes(tag));
  };

  const filterByPlatform = (platform: string) => {
    return prompts.filter(prompt => prompt.platform === platform);
  };

  const getFavorites = () => {
    return prompts.filter(prompt => prompt.isFavorite);
  };

  const getRecent = (limit: number = 10) => {
    return [...prompts]
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, limit);
  };

  const getAllTags = () => {
    const tagSet = new Set<string>();
    prompts.forEach(prompt => prompt.tags.forEach(tag => tagSet.add(tag)));
    return Array.from(tagSet);
  };

  return {
    prompts,
    isLoading,
    addPrompt,
    updatePrompt,
    deletePrompt,
    duplicatePrompt,
    toggleFavorite,
    searchPrompts,
    filterByTag,
    filterByPlatform,
    getFavorites,
    getRecent,
    getAllTags,
  };
};
