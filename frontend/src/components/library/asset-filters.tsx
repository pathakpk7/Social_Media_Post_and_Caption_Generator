import { cn } from '@/utils/cn';
import { Filter, X, Star } from 'lucide-react';
import type { AssetType } from '@/hooks/use-content-library';

interface AssetFiltersProps {
  selectedType: AssetType | 'all';
  selectedPlatform: string | 'all';
  selectedCollection: string | 'all';
  showFavoritesOnly: boolean;
  onTypeChange: (type: AssetType | 'all') => void;
  onPlatformChange: (platform: string | 'all') => void;
  onCollectionChange: (collectionId: string | 'all') => void;
  onFavoritesToggle: () => void;
  onClear: () => void;
  collections: Array<{ id: string; name: string }>;
}

const assetTypes: Array<{ value: AssetType; label: string; icon: string }> = [
  { value: 'caption', label: 'Caption', icon: '📝' },
  { value: 'poster', label: 'Poster', icon: '🖼️' },
  { value: 'campaign', label: 'Campaign', icon: '📊' },
  { value: 'brand-kit', label: 'Brand Kit', icon: '🎨' },
  { value: 'template', label: 'Template', icon: '📋' },
  { value: 'prompt', label: 'Prompt', icon: '💡' },
];

const platforms = ['instagram', 'linkedin', 'facebook', 'twitter', 'youtube', 'pinterest', 'threads'];

export const AssetFilters = ({
  selectedType,
  selectedPlatform,
  selectedCollection,
  showFavoritesOnly,
  onTypeChange,
  onPlatformChange,
  onCollectionChange,
  onFavoritesToggle,
  onClear,
  collections,
}: AssetFiltersProps) => {
  const hasActiveFilters = selectedType !== 'all' || selectedPlatform !== 'all' || selectedCollection !== 'all' || showFavoritesOnly;

  return (
    <div className="p-4 rounded-2xl bg-card border border-border space-y-4 shadow-sm">
      {/* Row 1: Asset Type Horizontal Scrollable Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <span className="text-caption font-bold tracking-wider uppercase text-text-muted shrink-0 mr-1 flex items-center gap-1">
          <Filter className="w-3.5 h-3.5 text-primary" /> Type:
        </span>
        
        <button
          onClick={() => onTypeChange('all')}
          className={cn(
            'px-3.5 py-1.5 rounded-full text-small font-semibold transition-all whitespace-nowrap border shrink-0',
            selectedType === 'all'
              ? 'bg-primary text-white border-primary shadow-sm'
              : 'bg-card text-text-secondary border-border hover:border-primary/40'
          )}
        >
          All
        </button>

        {assetTypes.map(type => (
          <button
            key={type.value}
            onClick={() => onTypeChange(type.value)}
            className={cn(
              'px-3.5 py-1.5 rounded-full text-small font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap border shrink-0',
              selectedType === type.value
                ? 'bg-primary text-white border-primary shadow-sm'
                : 'bg-card text-text-secondary border-border hover:border-primary/40'
            )}
          >
            <span>{type.icon}</span>
            {type.label}
          </button>
        ))}
      </div>

      {/* Row 2: Horizontal Dropdowns & Toggles */}
      <div className="flex items-center justify-between flex-wrap gap-3 pt-3 border-t border-border">
        <div className="flex items-center gap-3 flex-wrap">
          {/* Platform Select Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-caption font-medium text-text-muted">Platform:</span>
            <select
              value={selectedPlatform}
              onChange={(e) => onPlatformChange(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-card border border-border text-small font-semibold text-text-primary capitalize focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="all">All Platforms</option>
              {platforms.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          {/* Collection Select Dropdown */}
          {collections.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-caption font-medium text-text-muted">Collection:</span>
              <select
                value={selectedCollection}
                onChange={(e) => onCollectionChange(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-card border border-border text-small font-semibold text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Collections</option>
                {collections.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          )}

          {/* Favorites Button */}
          <button
            onClick={onFavoritesToggle}
            className={cn(
              'px-3 py-1.5 rounded-xl text-small font-semibold transition-all flex items-center gap-1.5 border',
              showFavoritesOnly
                ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
                : 'bg-card text-text-secondary border-border hover:border-amber-400'
            )}
          >
            <Star className={cn('w-3.5 h-3.5', showFavoritesOnly ? 'fill-white' : 'text-amber-500')} />
            Favorites Only
          </button>
        </div>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <button
            onClick={onClear}
            className="text-small font-semibold text-rose-500 hover:text-rose-600 flex items-center gap-1 px-3 py-1.5 rounded-xl hover:bg-rose-500/10 transition-colors"
          >
            <X className="w-4 h-4" />
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
};
