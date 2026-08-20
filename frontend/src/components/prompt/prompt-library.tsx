import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WorkspaceCard } from '@/components/workspace/workspace-card';
import { Input } from '@/components/forms/input';
import { Button } from '@/components/ui/button';
import { usePromptLibrary, type SavedPrompt } from '@/hooks/prompt/use-prompt-library';
import { Star, Trash2, Copy, Heart, Filter, Clock, X } from 'lucide-react';
import { cn } from '@/utils/cn';

interface PromptLibraryProps {
  onSelectPrompt?: (prompt: SavedPrompt) => void;
  onClose?: () => void;
}

export const PromptLibrary = ({ onSelectPrompt, onClose }: PromptLibraryProps) => {
  const {
    prompts,
    searchPrompts,
    getFavorites,
    getRecent,
    getAllTags,
    deletePrompt,
    duplicatePrompt,
    toggleFavorite,
  } = usePromptLibrary();

  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedTag, setSelectedTag] = React.useState<string | null>(null);
  const [selectedPlatform, setSelectedPlatform] = React.useState<string | null>(null);
  const [view, setView] = React.useState<'all' | 'favorites' | 'recent'>('all');

  const filteredPrompts = React.useMemo(() => {
    let filtered = prompts;

    if (view === 'favorites') {
      filtered = getFavorites();
    } else if (view === 'recent') {
      filtered = getRecent(20);
    }

    if (searchQuery) {
      filtered = searchPrompts(searchQuery);
    }

    if (selectedTag) {
      filtered = filtered.filter(p => p.tags.includes(selectedTag));
    }

    if (selectedPlatform) {
      filtered = filtered.filter(p => p.platform === selectedPlatform);
    }

    return filtered;
  }, [prompts, searchQuery, selectedTag, selectedPlatform, view, searchPrompts, getFavorites, getRecent]);

  const allTags = getAllTags();

  const handleSelect = (prompt: SavedPrompt) => {
    onSelectPrompt?.(prompt);
  };

  const handleDuplicate = (e: React.MouseEvent, prompt: SavedPrompt) => {
    e.stopPropagation();
    duplicatePrompt(prompt.id);
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (confirm('Delete this prompt?')) {
      deletePrompt(id);
    }
  };

  const handleToggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    toggleFavorite(id);
  };

  return (
    <WorkspaceCard padding="lg">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-title font-semibold text-text-primary">Prompt Library</h2>
        {onClose && (
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Search */}
      <div className="mb-4">
        <Input
          placeholder="Search prompts..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* View Toggle */}
      <div className="flex gap-2 mb-4">
        <Button
          variant={view === 'all' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setView('all')}
        >
          All
        </Button>
        <Button
          variant={view === 'favorites' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setView('favorites')}
        >
          <Heart className="w-4 h-4 mr-1" />
          Favorites
        </Button>
        <Button
          variant={view === 'recent' ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setView('recent')}
        >
          <Clock className="w-4 h-4 mr-1" />
          Recent
        </Button>
      </div>

      {/* Filters */}
      {(allTags.length > 0 || selectedPlatform) && (
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Filter className="w-4 h-4 text-text-muted" />
            <span className="text-small text-text-muted">Filters</span>
            {selectedTag && (
              <button
                onClick={() => setSelectedTag(null)}
                className="px-2 py-1 bg-primary/10 text-primary text-caption rounded-full"
              >
                {selectedTag} <X className="w-3 h-3 inline" />
              </button>
            )}
            {selectedPlatform && (
              <button
                onClick={() => setSelectedPlatform(null)}
                className="px-2 py-1 bg-primary/10 text-primary text-caption rounded-full"
              >
                {selectedPlatform} <X className="w-3 h-3 inline" />
              </button>
            )}
          </div>
          
          {allTags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {allTags.slice(0, 8).map(tag => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                  className={cn(
                    'px-3 py-1 rounded-full text-caption transition-all',
                    selectedTag === tag
                      ? 'bg-primary text-white'
                      : 'bg-card border border-border hover:border-primary'
                  )}
                >
                  #{tag}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Prompt List */}
      <div className="space-y-2 max-h-96 overflow-y-auto">
        <AnimatePresence>
          {filteredPrompts.length === 0 ? (
            <div className="text-center py-8 text-text-muted">
              <p className="text-small">No prompts found</p>
            </div>
          ) : (
            filteredPrompts.map((prompt) => (
              <motion.div
                key={prompt.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onClick={() => handleSelect(prompt)}
                className="p-4 rounded-xl bg-card border-2 border-border hover:border-primary cursor-pointer transition-all group"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-small font-medium text-text-primary truncate">
                        {prompt.title}
                      </h3>
                      {prompt.isFavorite && (
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      )}
                    </div>
                    <p className="text-caption text-text-secondary line-clamp-2 mb-2">
                      {prompt.content}
                    </p>
                    <div className="flex items-center gap-2">
                      {prompt.platform && (
                        <span className="px-2 py-0.5 bg-primary/10 text-primary text-caption rounded-full">
                          {prompt.platform}
                        </span>
                      )}
                      {prompt.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-caption text-text-muted">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => handleToggleFavorite(e, prompt.id)}
                      className="p-2 hover:bg-card rounded-lg transition-colors"
                    >
                      <Heart
                        className={cn(
                          'w-4 h-4',
                          prompt.isFavorite ? 'text-red-500 fill-red-500' : 'text-text-muted'
                        )}
                      />
                    </button>
                    <button
                      onClick={(e) => handleDuplicate(e, prompt)}
                      className="p-2 hover:bg-card rounded-lg transition-colors"
                    >
                      <Copy className="w-4 h-4 text-text-muted" />
                    </button>
                    <button
                      onClick={(e) => handleDelete(e, prompt.id)}
                      className="p-2 hover:bg-card rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-text-muted hover:text-danger" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </WorkspaceCard>
  );
};
