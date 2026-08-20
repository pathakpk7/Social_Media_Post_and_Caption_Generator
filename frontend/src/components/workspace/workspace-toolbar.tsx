import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { Button } from '@/components/ui/button';
import { Save, Copy, Download, RotateCcw, History } from 'lucide-react';

export interface WorkspaceToolbarProps {
  onSave?: () => void;
  onCopy?: () => void;
  onExport?: () => void;
  onReset?: () => void;
  onHistory?: () => void;
  className?: string;
  disabled?: boolean;
}

export const WorkspaceToolbar = ({
  onSave,
  onCopy,
  onExport,
  onReset,
  onHistory,
  className,
  disabled = false,
}: WorkspaceToolbarProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        'flex items-center gap-2 p-4 border-t border-border bg-card/50',
        className
      )}
    >
      <div className="flex-1" />
      
      <div className="flex items-center gap-2">
        {onHistory && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onHistory}
            disabled={disabled}
            aria-label="View history"
          >
            <History className="w-4 h-4" />
          </Button>
        )}
        
        {onReset && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            disabled={disabled}
            aria-label="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        )}
        
        {onCopy && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onCopy}
            disabled={disabled}
            aria-label="Copy"
          >
            <Copy className="w-4 h-4" />
          </Button>
        )}
        
        {onSave && (
          <Button
            variant="outline"
            size="sm"
            onClick={onSave}
            disabled={disabled}
            aria-label="Save"
          >
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
        )}
        
        {onExport && (
          <Button
            variant="primary"
            size="sm"
            onClick={onExport}
            disabled={disabled}
            aria-label="Export"
          >
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        )}
      </div>
    </motion.div>
  );
};
