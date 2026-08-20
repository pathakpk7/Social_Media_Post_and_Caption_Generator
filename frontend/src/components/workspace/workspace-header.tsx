import * as React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { Button } from '@/components/ui/button';
import { ArrowLeft, MoreVertical } from 'lucide-react';

export interface WorkspaceHeaderProps {
  title: string;
  description?: string;
  status?: 'idle' | 'loading' | 'success' | 'error';
  statusText?: string;
  breadcrumb?: React.ReactNode;
  actions?: React.ReactNode;
  onBack?: () => void;
}

const statusColors = {
  idle: 'bg-text-muted',
  loading: 'bg-warning animate-pulse',
  success: 'bg-success',
  error: 'bg-danger',
};

export const WorkspaceHeader = ({
  title,
  description,
  status = 'idle',
  statusText,
  breadcrumb,
  actions,
  onBack,
}: WorkspaceHeaderProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-between p-4 border-b border-border bg-card/50"
    >
      <div className="flex items-center gap-4 flex-1">
        {onBack && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            aria-label="Go back"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
        )}
        
        <div className="flex-1">
          {breadcrumb && (
            <div className="text-caption text-text-muted mb-1">
              {breadcrumb}
            </div>
          )}
          
          <div className="flex items-center gap-3">
            <h1 className="text-title font-semibold text-text-primary">
              {title}
            </h1>
            
            {status !== 'idle' && (
              <div className="flex items-center gap-2">
                <div className={cn('w-2 h-2 rounded-full', statusColors[status])} />
                {statusText && (
                  <span className="text-small text-text-muted">
                    {statusText}
                  </span>
                )}
              </div>
            )}
          </div>
          
          {description && (
            <p className="text-small text-text-secondary mt-0.5">
              {description}
            </p>
          )}
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        {actions}
        
        <Button variant="ghost" size="icon" aria-label="More options">
          <MoreVertical className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
};
