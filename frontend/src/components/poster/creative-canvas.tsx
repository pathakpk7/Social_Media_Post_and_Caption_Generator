import * as React from 'react';
import { memo } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { EmptyCard } from '@/components/cards/empty-card';
import { Image as ImageIcon, ZoomIn, ZoomOut, Maximize2, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface CreativeCanvasProps {
  image: string | null;
  isLoading?: boolean;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onFit?: () => void;
  onFullscreen?: () => void;
  onReset?: () => void;
  zoom?: number;
}

export const CreativeCanvas = memo(({ image, isLoading, onZoomIn, onZoomOut, onFit, onFullscreen, zoom }: CreativeCanvasProps) => {
  const [isFullscreen, setIsFullscreen] = React.useState(false);

  const handleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    onFullscreen?.();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px] bg-card border border-border rounded-xl">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" />
          <p className="text-small text-text-muted">Creating your poster...</p>
        </div>
      </div>
    );
  }

  if (!image) {
    return (
      <div className="flex items-center justify-center h-full min-h-[400px] bg-card border border-border rounded-xl">
        <EmptyCard
          icon={<ImageIcon className="w-12 h-12 text-text-muted" />}
          title="No poster generated yet"
          description="Upload an image and click Generate to create your AI-powered poster."
        />
      </div>
    );
  }

  return (
    <div className={cn(
      'relative bg-card border border-border rounded-xl overflow-hidden',
      isFullscreen && 'fixed inset-4 z-50 rounded-2xl'
    )}>
      {/* Floating Canvas Controls Toolbar */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 px-3 py-1.5 rounded-full shadow-2xl z-20">
        <span className="px-2 py-0.5 rounded-full bg-slate-800 text-[11px] font-semibold text-slate-300 mr-1">
          {zoom}%
        </span>
        <Button
          variant="ghost"
          size="icon"
          onClick={onZoomOut}
          className="h-7 w-7 text-white hover:bg-white/20"
          aria-label="Zoom out"
        >
          <ZoomOut className="w-3.5 h-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={onZoomIn}
          className="h-7 w-7 text-white hover:bg-white/20"
          aria-label="Zoom in"
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={onFit}
          className="h-7 w-7 text-white hover:bg-white/20"
          aria-label="Fit to screen"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleFullscreen}
          className="h-7 w-7 text-white hover:bg-white/20"
          aria-label="Toggle fullscreen"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </Button>
      </div>

      {/* Image Display */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative w-full h-full"
      >
        <img
          src={image}
          alt="Generated poster"
          className="w-full h-full object-contain"
          style={{ transform: `scale(${(zoom || 100) / 100})` }}
        />
      </motion.div>
    </div>
  );
});

CreativeCanvas.displayName = 'CreativeCanvas';
