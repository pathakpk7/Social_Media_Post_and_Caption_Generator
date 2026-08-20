import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from '@/components/ui/toast';
import { useContentLibrary } from '@/hooks/use-content-library';
import { AssetCard } from '@/components/library/asset-card';
import { AssetFilters } from '@/components/library/asset-filters';
import { AssetSearch } from '@/components/library/asset-search';
import { ViewToggle } from '@/components/library/view-toggle';
import { BulkActions } from '@/components/library/bulk-actions';
import { AssetDrawer } from '@/components/library/asset-drawer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/forms/input';
import { cn } from '@/utils/cn';
import { Inbox, FolderPlus } from 'lucide-react';
import { WorkspaceLayout } from '@/components/workspace/workspace-layout';
import type { ViewMode, SortOption, AssetType } from '@/hooks/use-content-library';

export const LibraryPage = () => {
  const {
    assets,
    collections,
    deleteAsset,
    duplicateAsset,
    toggleFavorite,
    addCollection,
    searchAssets,
    filterByType,
    filterByPlatform,
    filterByCollection,
    filterByFavorites,
    sortAssets,
    exportAsset,
    exportAssets,
    deleteAssets,
  } = useContentLibrary();

  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedType, setSelectedType] = React.useState<AssetType | 'all'>('all');
  const [selectedPlatform, setSelectedPlatform] = React.useState<string | 'all'>('all');
  const [selectedCollectionId, setSelectedCollectionId] = React.useState<string | 'all'>('all');
  const [showFavoritesOnly, setShowFavoritesOnly] = React.useState(false);
  const [viewMode, setViewMode] = React.useState<ViewMode>('grid');
  const [sortBy, setSortBy] = React.useState<SortOption>('newest');
  const [selectedAssetId, setSelectedAssetId] = React.useState<string | null>(null);
  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(new Set());
  const [showCollectionModal, setShowCollectionModal] = React.useState(false);
  const [newCollectionName, setNewCollectionName] = React.useState('');

  const filteredAssets = React.useMemo(() => {
    let filtered = assets;

    if (searchQuery) {
      filtered = searchAssets(searchQuery);
    }

    if (selectedType !== 'all') {
      filtered = filterByType(selectedType);
    }

    if (selectedPlatform !== 'all') {
      filtered = filterByPlatform(selectedPlatform);
    }

    if (selectedCollectionId !== 'all') {
      filtered = filterByCollection(selectedCollectionId);
    }

    if (showFavoritesOnly) {
      filtered = filterByFavorites();
    }

    return sortAssets(filtered, sortBy);
  }, [assets, searchQuery, selectedType, selectedPlatform, selectedCollectionId, showFavoritesOnly, sortBy, searchAssets, filterByType, filterByPlatform, filterByCollection, filterByFavorites, sortAssets]);

  const handleClearFilters = () => {
    setSelectedType('all');
    setSelectedPlatform('all');
    setSelectedCollectionId('all');
    setShowFavoritesOnly(false);
    setSearchQuery('');
  };

  const handleSelectAsset = (id: string) => {
    setSelectedAssetId(id);
  };

  const handleClearSelection = () => {
    setSelectedIds(new Set());
  };

  const handleBulkDelete = () => {
    if (confirm(`Delete ${selectedIds.size} items?`)) {
      deleteAssets(Array.from(selectedIds));
      setSelectedIds(new Set());
      toast.success('Items deleted');
    }
  };

  const handleBulkExport = () => {
    exportAssets(Array.from(selectedIds));
    setSelectedIds(new Set());
    toast.success('Items exported');
  };

  const handleBulkCopy = () => {
    const selectedItems = assets.filter(a => selectedIds.has(a.id));
    const text = selectedItems.map(a => a.content || a.title).join('\n\n');
    navigator.clipboard.writeText(text);
    toast.success(`${selectedIds.size} items copied to clipboard`);
  };

  const handleBulkDuplicate = () => {
    Array.from(selectedIds).forEach(id => duplicateAsset(id));
    setSelectedIds(new Set());
    toast.success('Items duplicated');
  };

  const handleCreateCollection = () => {
    if (newCollectionName.trim()) {
      addCollection({
        name: newCollectionName,
        icon: '📁',
        color: '#6366F1',
      });
      setNewCollectionName('');
      setShowCollectionModal(false);
      toast.success('Collection created');
    }
  };

  const handleAssetFavorite = (id: string) => {
    toggleFavorite(id);
  };

  const handleAssetDuplicate = (id: string) => {
    duplicateAsset(id);
    toast.success('Asset duplicated');
  };

  const handleAssetDelete = (id: string) => {
    deleteAsset(id);
    toast.success('Asset deleted');
    if (selectedAssetId === id) {
      setSelectedAssetId(null);
    }
  };

  const handleAssetDownload = (id: string) => {
    exportAsset(id);
    toast.success('Asset exported');
  };

  const handleAssetEdit = () => {};

  const selectedAsset = selectedAssetId ? assets.find(a => a.id === selectedAssetId) ?? null : null;

  return (
    <WorkspaceLayout
      headerProps={{
        title: "📚 Content Library",
        description: "Organize, manage, and export your AI-generated creative assets"
      }}
    >
      <div className="max-w-7xl mx-auto space-y-6 pb-12">
        {/* Search & Action Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex-1">
            <AssetSearch value={searchQuery} onChange={setSearchQuery} />
          </div>
          <div className="flex items-center gap-3">
            <Button size="sm" variant="outline" onClick={() => setShowCollectionModal(true)}>
              <FolderPlus className="w-4 h-4 mr-2" />
              New Collection
            </Button>
            <ViewToggle viewMode={viewMode} onViewChange={setViewMode} />
          </div>
        </div>

        {/* Horizontal Filters Bar (Full Width) */}
        <AssetFilters
          selectedType={selectedType}
          selectedPlatform={selectedPlatform}
          selectedCollection={selectedCollectionId}
          showFavoritesOnly={showFavoritesOnly}
          onTypeChange={setSelectedType}
          onPlatformChange={setSelectedPlatform}
          onCollectionChange={setSelectedCollectionId}
          onFavoritesToggle={() => setShowFavoritesOnly(!showFavoritesOnly)}
          onClear={handleClearFilters}
          collections={collections}
        />

        {/* Sort & Count Bar */}
        <div className="flex items-center justify-between">
          <p className="text-small font-medium text-text-secondary">
            Showing <span className="font-bold text-text-primary">{filteredAssets.length}</span> {filteredAssets.length === 1 ? 'asset' : 'assets'}
          </p>
          <div className="flex items-center gap-2">
            <span className="text-caption text-text-muted hidden sm:inline">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-3 py-1.5 bg-card border border-border rounded-xl text-small font-semibold text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="recently-edited">Recently Edited</option>
              <option value="most-used">Most Used</option>
              <option value="alphabetical">Alphabetical (A-Z)</option>
            </select>
          </div>
        </div>

        {/* Asset Cards Full-Width Responsive Grid */}
        {filteredAssets.length === 0 ? (
          <div className="text-center py-20 bg-card/40 border border-dashed border-border rounded-2xl p-8">
            <Inbox className="w-12 h-12 mx-auto mb-3 text-text-muted opacity-40" />
            <h3 className="text-title font-bold text-text-primary mb-1">No creative assets found</h3>
            <p className="text-small text-text-secondary mb-6 max-w-sm mx-auto">
              {searchQuery || selectedType !== 'all' || selectedPlatform !== 'all' || showFavoritesOnly
                ? 'No items match your active filters or search terms.'
                : 'Start generating captions and posters in AI Social Studio to save them here.'}
            </p>
            {(searchQuery || selectedType !== 'all' || selectedPlatform !== 'all' || showFavoritesOnly) && (
              <Button variant="outline" onClick={handleClearFilters}>
                Clear Active Filters
              </Button>
            )}
          </div>
        ) : (
          <div
            className={cn(
              'grid gap-6',
              viewMode === 'grid'
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                : 'grid-cols-1'
            )}
          >
            {filteredAssets.map(asset => (
              <AssetCard
                key={asset.id}
                asset={asset}
                viewMode={viewMode}
                isSelected={selectedIds.has(asset.id)}
                onSelect={() => handleSelectAsset(asset.id)}
                onFavorite={() => handleAssetFavorite(asset.id)}
                onDuplicate={() => handleAssetDuplicate(asset.id)}
                onDelete={() => handleAssetDelete(asset.id)}
                onDownload={() => handleAssetDownload(asset.id)}
                onEdit={handleAssetEdit}
              />
            ))}
          </div>
        )}

        {/* Bulk Actions Bar */}
        <BulkActions
          selectedCount={selectedIds.size}
          onClear={handleClearSelection}
          onCopy={handleBulkCopy}
          onDelete={handleBulkDelete}
          onExport={handleBulkExport}
          onDuplicate={handleBulkDuplicate}
        />

        {/* Asset Drawer */}
        <AssetDrawer
          asset={selectedAsset}
          isOpen={!!selectedAsset}
          onClose={() => setSelectedAssetId(null)}
          onFavorite={() => selectedAsset && handleAssetFavorite(selectedAsset.id)}
          onDuplicate={() => selectedAsset && handleAssetDuplicate(selectedAsset.id)}
          onDelete={() => selectedAsset && handleAssetDelete(selectedAsset.id)}
          onDownload={() => selectedAsset && handleAssetDownload(selectedAsset.id)}
          onEdit={() => handleAssetEdit()}
        />

        {/* Create Collection Modal */}
        <AnimatePresence>
          {showCollectionModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCollectionModal(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-card border border-border rounded-2xl p-6 w-full max-w-md shadow-2xl space-y-4"
              >
                <h3 className="text-title font-bold text-text-primary">Create New Collection</h3>
                <Input
                  value={newCollectionName}
                  onChange={(e) => setNewCollectionName(e.target.value)}
                  placeholder="Collection name (e.g. Q3 Marketing)"
                  onKeyDown={(e) => e.key === 'Enter' && handleCreateCollection()}
                />
                <div className="flex justify-end gap-3 pt-2">
                  <Button variant="outline" onClick={() => setShowCollectionModal(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCreateCollection}>
                    Create Collection
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </WorkspaceLayout>
  );
};
