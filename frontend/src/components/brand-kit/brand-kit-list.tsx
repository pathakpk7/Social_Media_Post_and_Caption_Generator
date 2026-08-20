import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WorkspaceCard } from '@/components/workspace/workspace-card';
import { WorkspaceSection } from '@/components/workspace/workspace-section';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/forms/input';
import { useBrandKit } from '@/hooks/use-brand-kit';
import { cn } from '@/utils/cn';
import { Search, Plus, Edit, Trash2, Copy, Download, Palette } from 'lucide-react';

interface BrandKitListProps {
  onSelect?: (brandKitId: string) => void;
  onEdit?: (brandKitId: string) => void;
}

export const BrandKitList = ({ onSelect, onEdit }: BrandKitListProps) => {
  const { brandKits, deleteBrandKit, duplicateBrandKit, exportBrandKit, searchBrandKits, getAllCategories } = useBrandKit();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null);

  const filteredKits = React.useMemo(() => {
    let filtered = brandKits;
    
    if (searchQuery) {
      filtered = searchBrandKits(searchQuery);
    }
    
    if (selectedCategory) {
      filtered = filtered.filter(kit => kit.businessCategory === selectedCategory);
    }
    
    return filtered;
  }, [brandKits, searchQuery, selectedCategory, searchBrandKits]);

  const categories = getAllCategories();

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Delete brand kit "${name}"?`)) {
      deleteBrandKit(id);
    }
  };

  const handleDuplicate = (id: string) => {
    duplicateBrandKit(id);
  };

  const handleExport = (id: string) => {
    exportBrandKit(id);
  };

  return (
    <WorkspaceCard padding="lg">
      <WorkspaceSection 
        title="Brand Kits" 
        description="Manage your brand identities"
        actions={
          <Button size="sm" onClick={() => onEdit?.('new')}>
            <Plus className="w-4 h-4 mr-2" />
            New Brand Kit
          </Button>
        }
      >
        {/* Search */}
        <div className="mb-4">
          <Input
            placeholder="Search brand kits..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search className="w-4 h-4 text-text-muted" />}
          />
        </div>

        {/* Category Filter */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            <button
              onClick={() => setSelectedCategory(null)}
              className={cn(
                'px-3 py-1.5 rounded-full text-small transition-all',
                selectedCategory === null
                  ? 'bg-primary text-white'
                  : 'bg-card border border-border hover:border-primary'
              )}
            >
              All
            </button>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(selectedCategory === category ? null : category)}
                className={cn(
                  'px-3 py-1.5 rounded-full text-small transition-all',
                  selectedCategory === category
                    ? 'bg-primary text-white'
                    : 'bg-card border border-border hover:border-primary'
                )}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {/* Brand Kit Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {filteredKits.length === 0 ? (
              <div className="col-span-full text-center py-12 text-text-muted">
                <Palette className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-small">No brand kits found</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => onEdit?.('new')}
                >
                  Create your first brand kit
                </Button>
              </div>
            ) : (
              filteredKits.map((kit) => (
                <motion.div
                  key={kit.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  layout
                >
                  <div
                    onClick={() => onSelect?.(kit.id)}
                    className="p-4 rounded-xl bg-card border-2 border-border hover:border-primary cursor-pointer transition-all group"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        {kit.logo && (
                          <img
                            src={kit.logo}
                            alt={kit.name}
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                        )}
                        <div>
                          <h3 className="text-small font-medium text-text-primary">
                            {kit.name}
                          </h3>
                          <p className="text-caption text-text-muted">
                            {kit.businessCategory}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Color Palette */}
                    <div className="flex gap-2 mb-3">
                      <div
                        className="w-8 h-8 rounded-lg border border-border"
                        style={{ backgroundColor: kit.primaryColor }}
                      />
                      <div
                        className="w-8 h-8 rounded-lg border border-border"
                        style={{ backgroundColor: kit.secondaryColor }}
                      />
                      <div
                        className="w-8 h-8 rounded-lg border border-border"
                        style={{ backgroundColor: kit.accentColor }}
                      />
                    </div>

                    {/* Brand Voice */}
                    <div className="mb-3">
                      <span className="px-2 py-1 bg-primary/10 text-primary text-caption rounded-full">
                        {kit.brandVoice}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onEdit?.(kit.id);
                        }}
                        className="p-2 hover:bg-card rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4 text-text-muted" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDuplicate(kit.id);
                        }}
                        className="p-2 hover:bg-card rounded-lg transition-colors"
                        title="Duplicate"
                      >
                        <Copy className="w-4 h-4 text-text-muted" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleExport(kit.id);
                        }}
                        className="p-2 hover:bg-card rounded-lg transition-colors"
                        title="Export"
                      >
                        <Download className="w-4 h-4 text-text-muted" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(kit.id, kit.name);
                        }}
                        className="p-2 hover:bg-card rounded-lg transition-colors"
                        title="Delete"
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
      </WorkspaceSection>
    </WorkspaceCard>
  );
};
