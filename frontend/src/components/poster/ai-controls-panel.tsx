import { memo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WorkspaceCard } from '@/components/workspace/workspace-card';
import { WorkspaceSection } from '@/components/workspace/workspace-section';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import {
  Download,
  RefreshCw,
  Copy,
  Sparkles,
  MessageSquarePlus,
  RotateCcw,
  Sliders,
  Check
} from 'lucide-react';

export interface AiControlsPanelProps {
  isGenerating?: boolean;
  generatedImage?: string | null;
  generationTime?: number;
  prompt?: string;
  style?: string;
  platform?: string;
  onRegenerate?: (refinement?: string) => void;
  onDownload?: (format: 'png' | 'jpg' | 'pdf') => void;
  onCopyPrompt?: () => void;
  onCopySettings?: () => void;
  onUseAgain?: () => void;
}

const refinementChips = [
  { id: 'minimal', label: 'More Minimal ✨' },
  { id: 'vibrant', label: 'More Vibrant 🎨' },
  { id: 'professional', label: 'More Professional 💼' },
  { id: 'cinematic', label: 'More Cinematic 🎬' },
];

export const AiControlsPanel = memo(({
  isGenerating = false,
  generatedImage,
  generationTime,
  prompt,
  style,
  platform,
  onRegenerate,
  onDownload,
  onCopyPrompt,
  onCopySettings,
  onUseAgain,
}: AiControlsPanelProps) => {
  const navigate = useNavigate();
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedSettings, setCopiedSettings] = useState(false);
  const [showRefinements, setShowRefinements] = useState(false);

  const handleCopyPromptClick = () => {
    onCopyPrompt?.();
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const handleCopySettingsClick = () => {
    onCopySettings?.();
    setCopiedSettings(true);
    setTimeout(() => setCopiedSettings(false), 2000);
  };

  const handleCreateCaption = () => {
    if (prompt) {
      navigate('/caption', { state: { caption: prompt, platform: platform || 'instagram' } });
    } else {
      navigate('/caption');
    }
  };

  if (!generatedImage || isGenerating) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4 text-text-primary"
    >
      {/* 1. PRIMARY RESULT ACTION BAR */}
      <WorkspaceCard padding="lg" className="border border-border/80 shadow-lg bg-card/80 backdrop-blur-md">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Main Download Button */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Button
              variant="primary"
              size="lg"
              onClick={() => onDownload?.('png')}
              className="flex-1 sm:flex-none font-bold bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-md"
            >
              <Download className="w-4 h-4 mr-2" />
              Download PNG
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() => onDownload?.('jpg')}
              className="hidden sm:flex"
            >
              JPG
            </Button>
          </div>

          {/* Regenerate Button & Quick Refinements */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setShowRefinements(!showRefinements)}
              className="flex-1 sm:flex-none font-semibold border-primary/40 text-primary hover:bg-primary/10"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refine & Regenerate
            </Button>

            <Button
              variant="primary"
              size="lg"
              onClick={handleCreateCaption}
              className="font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm"
            >
              <MessageSquarePlus className="w-4 h-4 mr-2" />
              Create Caption →
            </Button>
          </div>
        </div>

        {/* REFINEMENT CHIPS COLLAPSIBLE */}
        <AnimatePresence>
          {showRefinements && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="pt-4 mt-4 border-t border-border/60"
            >
              <p className="text-caption text-text-muted mb-2.5 font-medium flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-primary" />
                <span>Quick Aesthetic Refinements:</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {refinementChips.map((chip) => (
                  <button
                    key={chip.id}
                    onClick={() => {
                      onRegenerate?.(chip.id);
                      setShowRefinements(false);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-card border border-border/80 text-xs font-semibold text-text-secondary hover:border-primary hover:text-primary transition-all shadow-sm"
                  >
                    {chip.label}
                  </button>
                ))}
                <button
                  onClick={() => {
                    onRegenerate?.();
                    setShowRefinements(false);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-primary/10 border border-primary/30 text-xs font-bold text-primary hover:bg-primary/20 transition-all"
                >
                  Standard Regenerate 🔄
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </WorkspaceCard>

      {/* 2. ADDITIONAL UTILITIES (Copy, Use Again, Information) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Copy & Reuse */}
        <WorkspaceCard padding="md" className="border border-border/70">
          <WorkspaceSection title="Actions & Shortcuts" icon={<Sparkles className="w-4 h-4 text-primary" />}>
            <div className="grid grid-cols-3 gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopyPromptClick}
                className="w-full text-xs font-semibold"
              >
                {copiedPrompt ? <Check className="w-3.5 h-3.5 mr-1 text-success" /> : <Copy className="w-3.5 h-3.5 mr-1" />}
                {copiedPrompt ? 'Copied' : 'Prompt'}
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopySettingsClick}
                className="w-full text-xs font-semibold"
              >
                {copiedSettings ? <Check className="w-3.5 h-3.5 mr-1 text-success" /> : <Copy className="w-3.5 h-3.5 mr-1" />}
                {copiedSettings ? 'Copied' : 'Settings'}
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={onUseAgain}
                className="w-full text-xs font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5 mr-1" />
                Use Again
              </Button>
            </div>
          </WorkspaceSection>
        </WorkspaceCard>

        {/* Image Information */}
        <WorkspaceCard padding="md" className="border border-border/70">
          <div className="flex items-center justify-between text-xs">
            <span className="text-text-muted font-medium">Generation Time:</span>
            <span className="font-bold text-primary">{generationTime ? `${generationTime}s` : '< 3s'}</span>
          </div>
          <div className="flex items-center justify-between text-xs mt-2">
            <span className="text-text-muted font-medium">Style & Format:</span>
            <span className="font-bold text-text-primary capitalize">{style || 'Modern'} • {platform || 'Instagram'}</span>
          </div>
        </WorkspaceCard>
      </div>
    </motion.div>
  );
});

AiControlsPanel.displayName = 'AiControlsPanel';
