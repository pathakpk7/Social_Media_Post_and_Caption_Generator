import { motion, AnimatePresence } from 'framer-motion';
import { WorkspaceCard } from '@/components/workspace/workspace-card';
import { WorkspaceSection } from '@/components/workspace/workspace-section';
import { Button } from '@/components/ui/button';
import { cn } from '@/utils/cn';
import { X, Star, Copy, Trash2, Download, Edit, Calendar, Hash } from 'lucide-react';
import type { Asset } from '@/hooks/use-content-library';

interface AssetDrawerProps {
  asset: Asset | null;
  isOpen: boolean;
  onClose: () => void;
  onFavorite?: () => void;
  onDuplicate?: () => void;
  onDelete?: () => void;
  onDownload?: () => void;
  onEdit?: () => void;
}

const typeLabels: Record<string, string> = {
  caption: 'Caption',
  poster: 'Poster',
  campaign: 'Campaign',
  'brand-kit': 'Brand Kit',
  template: 'Template',
  prompt: 'Prompt',
};

const platformColors: Record<string, string> = {
  instagram: 'bg-pink-100 text-pink-700',
  linkedin: 'bg-blue-100 text-blue-700',
  facebook: 'bg-blue-100 text-blue-700',
  twitter: 'bg-gray-100 text-gray-700',
  youtube: 'bg-red-100 text-red-700',
  pinterest: 'bg-red-100 text-red-700',
  threads: 'bg-gray-100 text-gray-700',
};

export const AssetDrawer = ({
  asset,
  isOpen,
  onClose,
  onFavorite,
  onDuplicate,
  onDelete,
  onDownload,
  onEdit,
}: AssetDrawerProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (!asset) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-2xl bg-background z-50 shadow-2xl overflow-y-auto"
          >
            <div className="p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-title font-bold text-text-primary">Asset Details</h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-card rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-text-muted" />
                </button>
              </div>

              {/* Preview */}
              {asset.thumbnail && (
                <div className="mb-6">
                  <img
                    src={asset.thumbnail}
                    alt={asset.title}
                    className="w-full rounded-xl border-2 border-border"
                  />
                </div>
              )}

              {/* Title & Metadata */}
              <WorkspaceCard padding="lg" className="mb-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-large font-bold text-text-primary mb-2">{asset.title}</h3>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={cn('px-3 py-1 rounded-full text-small capitalize', platformColors[asset.platform] || 'bg-gray-100 text-gray-700')}>
                          {asset.platform}
                        </span>
                        <span className="px-3 py-1 bg-primary/10 text-primary text-small rounded-full">
                          {typeLabels[asset.type] || asset.type}
                        </span>
                        {asset.isFavorite && (
                          <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-small rounded-full flex items-center gap-1">
                            <Star className="w-3 h-3 fill-current" />
                            Favorite
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={onFavorite}
                      className="p-2 hover:bg-card rounded-lg transition-colors"
                    >
                      <Star className={cn('w-5 h-5', asset.isFavorite ? 'text-yellow-500 fill-yellow-500' : 'text-text-muted')} />
                    </button>
                  </div>

                  {/* Dates */}
                  <div className="flex items-center gap-4 text-caption text-text-muted">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>Created {formatDate(asset.createdAt)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span>Used {asset.useCount} times</span>
                    </div>
                  </div>
                </div>
              </WorkspaceCard>

              {/* Content */}
              <WorkspaceCard padding="lg" className="mb-6">
                <WorkspaceSection title="Content" description="Generated content">
                  <div className="p-4 bg-card border-2 border-border rounded-lg">
                    <p className="text-body text-text-primary whitespace-pre-wrap">{asset.content}</p>
                  </div>
                </WorkspaceSection>
              </WorkspaceCard>

              {/* Prompt */}
              {asset.prompt && (
                <WorkspaceCard padding="lg" className="mb-6">
                  <WorkspaceSection title="Prompt Used" description="Original prompt">
                    <div className="p-4 bg-card border-2 border-border rounded-lg">
                      <p className="text-body text-text-muted whitespace-pre-wrap">{asset.prompt}</p>
                    </div>
                  </WorkspaceSection>
                </WorkspaceCard>
              )}

              {/* Tags */}
              {asset.tags.length > 0 && (
                <WorkspaceCard padding="lg" className="mb-6">
                  <WorkspaceSection title="Tags" description="Asset tags">
                    <div className="flex flex-wrap gap-2">
                      {asset.tags.map(tag => (
                        <span key={tag} className="px-3 py-1.5 bg-primary/10 text-primary text-small rounded-full flex items-center gap-1">
                          <Hash className="w-3 h-3" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </WorkspaceSection>
                </WorkspaceCard>
              )}

              {/* Actions */}
              <div className="flex items-center gap-3">
                <Button onClick={onEdit} className="flex-1">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
                <Button variant="outline" onClick={onDuplicate} className="flex-1">
                  <Copy className="w-4 h-4 mr-2" />
                  Duplicate
                </Button>
                <Button variant="outline" onClick={onDownload}>
                  <Download className="w-4 h-4" />
                </Button>
                <Button variant="outline" onClick={onDelete} className="text-danger hover:text-danger hover:bg-danger/10">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
