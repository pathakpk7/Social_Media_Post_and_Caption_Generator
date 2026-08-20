import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Trash2, Download, Copy, FolderOpen, X } from 'lucide-react';

export interface BulkActionsProps {
  selectedCount: number;
  onClear: () => void;
  onDelete: () => void;
  onExport: () => void;
  onDuplicate: () => void;
  onCopy?: () => void;
  onMove?: () => void;
}

export const BulkActions = ({
  selectedCount,
  onClear,
  onDelete,
  onExport,
  onDuplicate,
  onCopy,
  onMove,
}: BulkActionsProps) => {
  if (selectedCount === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
      >
        <div className="flex items-center gap-3 px-6 py-3 bg-card border-2 border-border rounded-xl shadow-2xl">
          <span className="text-small font-medium text-text-primary">
            {selectedCount} {selectedCount === 1 ? 'item' : 'items'} selected
          </span>

          <div className="h-4 w-px bg-border mx-2" />

          {onCopy && (
            <Button variant="ghost" size="sm" onClick={onCopy}>
              <Copy className="w-4 h-4 mr-2" />
              Copy
            </Button>
          )}

          <Button variant="ghost" size="sm" onClick={onDuplicate}>
            <Copy className="w-4 h-4 mr-2" />
            Duplicate
          </Button>

          <Button variant="ghost" size="sm" onClick={onExport}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>

          {onMove && (
            <Button variant="ghost" size="sm" onClick={onMove}>
              <FolderOpen className="w-4 h-4 mr-2" />
              Move
            </Button>
          )}

          <Button variant="ghost" size="sm" onClick={onDelete} className="text-danger hover:text-danger">
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </Button>

          <button
            onClick={onClear}
            className="p-1 hover:bg-border/50 rounded-lg text-text-muted transition-colors ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
