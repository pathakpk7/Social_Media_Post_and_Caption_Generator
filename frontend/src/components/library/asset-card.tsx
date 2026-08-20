import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { Star, Copy, Trash2, Download, Layers } from 'lucide-react';
import { toast } from '@/components/ui/toast';
import type { Asset, ViewMode } from '@/hooks/use-content-library';

interface AssetCardProps {
  asset: Asset;
  viewMode: ViewMode;
  isSelected?: boolean;
  onSelect?: () => void;
  onFavorite?: () => void;
  onDuplicate?: () => void;
  onDelete?: () => void;
  onDownload?: () => void;
  onEdit?: () => void;
}

const typeIcons: Record<string, string> = {
  caption: '✍️',
  poster: '🎨',
  campaign: '🚀',
  'brand-kit': '💼',
  template: '📋',
  prompt: '💡',
};

const platformBadgeStyles: Record<string, string> = {
  instagram: 'bg-gradient-to-r from-purple-500/10 to-pink-500/10 text-pink-500 border-pink-500/20',
  linkedin: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  facebook: 'bg-blue-600/10 text-blue-600 border-blue-600/20',
  twitter: 'bg-sky-500/10 text-sky-500 border-sky-500/20',
  x: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  youtube: 'bg-red-500/10 text-red-500 border-red-500/20',
  pinterest: 'bg-red-600/10 text-red-600 border-red-600/20',
};

export const AssetCard = ({
  asset,
  viewMode,
  isSelected,
  onSelect,
  onFavorite,
  onDuplicate,
  onDelete,
  onDownload,
}: AssetCardProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  const handleCopyContent = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(asset.content);
    toast.success('Copied to clipboard');
  };

  if (viewMode === 'list') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={onSelect}
        className={cn(
          'flex items-center gap-4 p-4 rounded-xl border transition-all cursor-pointer bg-card shadow-sm hover:shadow-md',
          isSelected ? 'border-primary ring-2 ring-primary/20' : 'border-border hover:border-primary/40'
        )}
      >
        <div className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center text-xl shrink-0">
          {typeIcons[asset.type] || '📄'}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-small font-bold text-slate-900 dark:text-slate-100 truncate">{asset.title}</h4>
            {asset.isFavorite && <Star className="w-4 h-4 text-amber-500 fill-amber-500 shrink-0" />}
          </div>
          <p className="text-small text-text-secondary line-clamp-1">{asset.content}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className={cn('px-2.5 py-0.5 rounded-full text-caption font-semibold border capitalize', platformBadgeStyles[asset.platform.toLowerCase()] || 'bg-slate-100 text-slate-700')}>
              {asset.platform}
            </span>
            <span className="text-caption text-text-muted">• {formatDate(asset.createdAt)}</span>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={handleCopyContent}
            className="p-2 hover:bg-card border border-transparent hover:border-border rounded-lg text-text-secondary hover:text-text-primary transition-colors"
            title="Copy Content"
          >
            <Copy className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onFavorite?.(); }}
            className="p-2 hover:bg-card border border-transparent hover:border-border rounded-lg transition-colors"
            title="Favorite"
          >
            <Star className={cn('w-4 h-4', asset.isFavorite ? 'text-amber-500 fill-amber-500' : 'text-text-muted')} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete?.(); }}
            className="p-2 hover:bg-card border border-transparent hover:border-border rounded-lg text-text-muted hover:text-rose-500 transition-colors"
            title="Delete"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    );
  }

  // Grid view (default)
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      onClick={onSelect}
      className={cn(
        'flex flex-col rounded-2xl border transition-all cursor-pointer bg-card shadow-sm hover:shadow-md overflow-hidden group',
        isSelected ? 'border-primary ring-2 ring-primary/20' : 'border-border hover:border-primary/40'
      )}
    >
      {/* Top Banner / Thumbnail */}
      {asset.thumbnail ? (
        <div className="h-44 w-full relative overflow-hidden bg-slate-900">
          <img src={asset.thumbnail} alt={asset.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-caption font-semibold text-white border border-white/20">
            {typeIcons[asset.type]} {asset.type.toUpperCase()}
          </div>
        </div>
      ) : (
        <div className="p-4 bg-gradient-to-r from-primary/10 via-secondary/10 to-transparent border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">{typeIcons[asset.type] || '📄'}</span>
            <span className="text-caption font-bold tracking-wider uppercase text-text-secondary">{asset.type}</span>
          </div>
          <span className={cn('px-2.5 py-0.5 rounded-full text-caption font-bold border capitalize', platformBadgeStyles[asset.platform.toLowerCase()] || 'bg-slate-100 text-slate-700')}>
            {asset.platform}
          </span>
        </div>
      )}

      {/* Card Content Body */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <h4 className="text-small font-bold text-slate-900 dark:text-slate-100 line-clamp-1">{asset.title}</h4>
            <button
              onClick={(e) => { e.stopPropagation(); onFavorite?.(); }}
              className="shrink-0 p-1 hover:bg-card rounded-md transition-colors"
            >
              <Star className={cn('w-4 h-4', asset.isFavorite ? 'text-amber-500 fill-amber-500' : 'text-text-muted hover:text-amber-500')} />
            </button>
          </div>

          <p className="text-small text-text-secondary line-clamp-3 leading-relaxed">
            {asset.content}
          </p>
        </div>

        {/* Tags */}
        {asset.tags && asset.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-2">
            {asset.tags.map(tag => (
              <span key={tag} className="px-2 py-0.5 bg-primary/10 text-primary font-semibold text-caption rounded-md">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer Actions */}
        <div className="pt-3 border-t border-border flex items-center justify-between text-caption text-text-muted">
          <span>{formatDate(asset.createdAt)}</span>
          <div className="flex items-center gap-1">
            <button
              onClick={handleCopyContent}
              className="p-1.5 hover:bg-card rounded-lg text-text-secondary hover:text-primary transition-colors"
              title="Copy Content"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onDuplicate?.(); }}
              className="p-1.5 hover:bg-card rounded-lg text-text-secondary hover:text-primary transition-colors"
              title="Duplicate"
            >
              <Layers className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onDownload?.(); }}
              className="p-1.5 hover:bg-card rounded-lg text-text-secondary hover:text-primary transition-colors"
              title="Export"
            >
              <Download className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onDelete?.(); }}
              className="p-1.5 hover:bg-card rounded-lg text-text-muted hover:text-rose-500 transition-colors"
              title="Delete"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
