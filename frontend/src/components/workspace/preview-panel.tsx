import * as React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { Sparkles, FileText } from 'lucide-react';
import { EmptyCard } from '@/components/cards/empty-card';

export type PreviewType = 'empty' | 'caption' | 'poster' | 'loading' | 'error';

export interface PreviewPanelProps {
  type?: PreviewType;
  title?: string;
  children?: React.ReactNode;
  className?: string;
}

export const PreviewPanel = ({ 
  type = 'empty', 
  title = 'Preview',
  children,
  className 
}: PreviewPanelProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(
        'flex flex-col h-full bg-card border-l border-border',
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <h2 className="text-title font-semibold text-text-primary">
          {title}
        </h2>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {type === 'empty' && (
          <EmptyCard
            icon={<Sparkles className="w-12 h-12 text-text-muted" />}
            title="No content to preview"
            description="Generate content to see a live preview here."
          />
        )}

        {type === 'loading' && (
          <div className="flex flex-col items-center justify-center h-full space-y-4">
            <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
            <p className="text-small text-text-muted">
              Generating preview...
            </p>
          </div>
        )}

        {type === 'error' && (
          <EmptyCard
            icon={<FileText className="w-12 h-12 text-danger" />}
            title="Preview unavailable"
            description="There was an error loading the preview."
          />
        )}

        {type === 'caption' && children}
        {type === 'poster' && children}
      </div>
    </motion.div>
  );
};
