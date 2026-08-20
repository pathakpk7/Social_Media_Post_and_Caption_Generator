import { cn } from '@/utils/cn';
import { Grid3X3, List, LayoutList } from 'lucide-react';
import type { ViewMode } from '@/hooks/use-content-library';

interface ViewToggleProps {
  viewMode: ViewMode;
  onViewChange: (mode: ViewMode) => void;
}

export const ViewToggle = ({ viewMode, onViewChange }: ViewToggleProps) => {
  return (
    <div className="flex items-center gap-1 p-1 bg-card border-2 border-border rounded-lg">
      <button
        onClick={() => onViewChange('grid')}
        className={cn(
          'p-2 rounded-md transition-all',
          viewMode === 'grid' ? 'bg-primary text-white' : 'hover:bg-primary/10 text-text-muted'
        )}
        title="Grid View"
      >
        <Grid3X3 className="w-4 h-4" />
      </button>
      <button
        onClick={() => onViewChange('list')}
        className={cn(
          'p-2 rounded-md transition-all',
          viewMode === 'list' ? 'bg-primary text-white' : 'hover:bg-primary/10 text-text-muted'
        )}
        title="List View"
      >
        <List className="w-4 h-4" />
      </button>
      <button
        onClick={() => onViewChange('compact')}
        className={cn(
          'p-2 rounded-md transition-all',
          viewMode === 'compact' ? 'bg-primary text-white' : 'hover:bg-primary/10 text-text-muted'
        )}
        title="Compact View"
      >
        <LayoutList className="w-4 h-4" />
      </button>
    </div>
  );
};
