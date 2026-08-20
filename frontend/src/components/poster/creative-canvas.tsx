import * as React from 'react';
import { memo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/cn';
import {
  Sparkles,
  ZoomIn,
  ZoomOut,
  Maximize2,
  RotateCcw,
  RefreshCw,
  AlertTriangle,
  Wand2,
  Layers
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface CreativeCanvasProps {
  image: string | null;
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onFit?: () => void;
  onFullscreen?: () => void;
  onPromptSelect?: (prompt: string) => void;
  zoom?: number;
}

const generationSteps = [
  'Understanding your idea...',
  'Preparing composition...',
  'Generating visual layout...',
  'Finalizing high-res poster...',
];

const sampleCanvasPrompts = [
  'Modern product launch poster for artisan coffee shop',
  'Minimalist tech conference announcement banner',
  'Cyberpunk Black Friday sale promotional graphic',
];

export const CreativeCanvas = memo(({
  image,
  isLoading,
  error,
  onRetry,
  onZoomIn,
  onZoomOut,
  onFit,
  onFullscreen,
  onPromptSelect,
  zoom = 100,
}: CreativeCanvasProps) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  React.useEffect(() => {
    let interval: number;
    if (isLoading) {
      setCurrentStepIndex(0);
      interval = window.setInterval(() => {
        setCurrentStepIndex((prev) => (prev + 1) % generationSteps.length);
      }, 1200);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleFullscreenToggle = () => {
    setIsFullscreen(!isFullscreen);
    onFullscreen?.();
  };

  // 1. LOADING STATE
  if (isLoading) {
    return (
      <div className="relative w-full h-full min-h-[500px] flex flex-col items-center justify-center p-8 bg-card/60 border border-border/80 rounded-2xl backdrop-blur-md overflow-hidden shadow-inner">
        {/* Ambient background glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-background to-secondary/10 opacity-70 animate-pulse" />

        <div className="relative z-10 text-center max-w-md space-y-6">
          <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-primary via-indigo-500 to-secondary blur-lg opacity-60 animate-spin" />
            <div className="relative w-20 h-20 rounded-2xl bg-card border border-primary/40 flex items-center justify-center shadow-2xl">
              <Sparkles className="w-10 h-10 text-primary animate-bounce" />
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-title font-bold text-text-primary">Creating your poster</h3>
            <p className="text-small text-primary font-medium transition-all">
              {generationSteps[currentStepIndex]}
            </p>
          </div>

          {/* Step Timeline Indicator */}
          <div className="space-y-2 text-left bg-background-surface/80 p-4 rounded-xl border border-border/60 shadow-sm">
            {generationSteps.map((step, idx) => {
              const isDone = idx < currentStepIndex;
              const isCurrent = idx === currentStepIndex;

              return (
                <div key={step} className="flex items-center gap-3">
                  <div
                    className={cn(
                      'w-2.5 h-2.5 rounded-full transition-all duration-300',
                      isDone
                        ? 'bg-success'
                        : isCurrent
                        ? 'bg-primary animate-ping'
                        : 'bg-border'
                    )}
                  />
                  <span
                    className={cn(
                      'text-caption transition-colors',
                      isDone
                        ? 'text-text-muted line-through'
                        : isCurrent
                        ? 'text-text-primary font-bold'
                        : 'text-text-muted/60'
                    )}
                  >
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // 2. ERROR STATE
  if (error) {
    return (
      <div className="relative w-full h-full min-h-[500px] flex flex-col items-center justify-center p-8 bg-card/60 border border-danger/30 rounded-2xl text-center shadow-lg">
        <div className="w-16 h-16 rounded-2xl bg-danger/10 text-danger flex items-center justify-center mb-4">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h3 className="text-title font-bold text-text-primary mb-2">
          Something went wrong while creating your poster
        </h3>
        <p className="text-small text-text-secondary max-w-md mb-6">
          {error || 'The AI poster generator encountered a temporary connection issue. Please try again.'}
        </p>

        <div className="flex items-center gap-3">
          {onRetry && (
            <Button variant="primary" onClick={onRetry} className="font-bold">
              <RefreshCw className="w-4 h-4 mr-2" />
              Retry Generation
            </Button>
          )}
        </div>
      </div>
    );
  }

  // 3. EMPTY CANVAS STATE
  if (!image) {
    return (
      <div className="relative w-full h-full min-h-[520px] flex flex-col items-center justify-center p-8 bg-card/40 border border-border/70 rounded-2xl text-center backdrop-blur-md overflow-hidden group">
        {/* Subtle grid pattern & radial background glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(124,92,252,0.1),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(124,92,252,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(124,92,252,0.03)_1px,transparent_1px)] bg-[size:32px_32px]" />

        <div className="relative z-10 max-w-lg space-y-5">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="w-20 h-20 rounded-3xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto shadow-inner group-hover:scale-105 transition-transform"
          >
            <Wand2 className="w-10 h-10 text-primary" />
          </motion.div>

          <div className="space-y-2">
            <h3 className="text-heading font-bold text-text-primary tracking-tight">
              ✨ Your canvas is waiting
            </h3>
            <p className="text-body text-text-secondary">
              Describe your idea on the left panel and let AI render your scroll-stopping poster.
            </p>
          </div>

          <div className="pt-4 border-t border-border/60">
            <p className="text-caption text-text-muted mb-3 font-semibold uppercase tracking-wider">
              Or try a sample concept:
            </p>
            <div className="flex flex-col gap-2">
              {sampleCanvasPrompts.map((p) => (
                <button
                  key={p}
                  onClick={() => onPromptSelect?.(p)}
                  className="px-3.5 py-2 rounded-xl bg-card/80 border border-border/60 text-caption text-text-secondary hover:border-primary/60 hover:text-primary transition-all text-left flex items-center justify-between"
                >
                  <span>{p}</span>
                  <Layers className="w-3.5 h-3.5 text-primary opacity-60" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 4. GENERATED POSTER CANVAS PREVIEW
  return (
    <>
      <div
        className={cn(
          'relative w-full h-full min-h-[500px] flex items-center justify-center p-6 bg-slate-950/80 border border-border/80 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-md',
          isFullscreen && 'fixed inset-4 z-50 rounded-2xl bg-slate-950 border-primary/40'
        )}
      >
        {/* Ambient Canvas Background Glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-secondary/10" />

        {/* Poster Image Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="relative max-w-full max-h-[650px] flex items-center justify-center z-10 shadow-2xl rounded-xl overflow-hidden border border-white/10"
        >
          <img
            src={image}
            alt="Generated AI Poster"
            className="w-auto h-auto max-h-[600px] max-w-full object-contain rounded-xl shadow-2xl"
            style={{ transform: `scale(${(zoom || 100) / 100})`, transition: 'transform 0.2s ease-out' }}
          />
        </motion.div>

        {/* Floating Controls Toolbar */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 px-3.5 py-1.5 rounded-full shadow-2xl z-20">
          <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-[11px] font-bold text-slate-300 mr-1">
            {zoom}%
          </span>
          <Button
            variant="ghost"
            size="icon"
            onClick={onZoomOut}
            className="h-8 w-8 text-white hover:bg-white/20"
            aria-label="Zoom out"
          >
            <ZoomOut className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onZoomIn}
            className="h-8 w-8 text-white hover:bg-white/20"
            aria-label="Zoom in"
          >
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onFit}
            className="h-8 w-8 text-white hover:bg-white/20"
            aria-label="Fit canvas"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleFullscreenToggle}
            className="h-8 w-8 text-white hover:bg-white/20"
            aria-label="Toggle fullscreen"
          >
            <Maximize2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Fullscreen Overlay Backdrop */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-40"
            onClick={handleFullscreenToggle}
          />
        )}
      </AnimatePresence>
    </>
  );
});

CreativeCanvas.displayName = 'CreativeCanvas';
