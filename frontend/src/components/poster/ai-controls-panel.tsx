import * as React from 'react';
import { memo } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { WorkspaceCard } from "@/components/workspace/workspace-card";

import {
  WorkspaceSection,
} from "@/components/workspace/workspace-section";
import { Button } from '@/components/ui/button';
import { Sparkles, RefreshCw, Shuffle, Copy, Download, Info } from 'lucide-react';

const generationSteps = [
  'Uploading Image...',
  'Analyzing...',
  'Generating...',
  'Enhancing...',
  'Optimizing...',
  'Finishing...',
];

export interface AiControlsPanelProps {
  isGenerating?: boolean;
  canGenerate?: boolean;
  onGenerate?: () => void;
  onRegenerate?: () => void;
  onRandomStyle?: () => void;
  onRandomPrompt?: () => void;
  onVariation?: () => void;
  onDownload?: (format: 'png' | 'jpg' | 'pdf') => void;
  onCopyPrompt?: () => void;
  onCopySettings?: () => void;
  generatedImage?: string | null;
  generationTime?: number;
  prompt?: string;
  style?: string;
  platform?: string;
}

export const AiControlsPanel = memo(({
  isGenerating = false,
  canGenerate = false,
  onGenerate,
  onRegenerate,
  onRandomStyle,
  onRandomPrompt,
  onVariation,
  onDownload,
  onCopyPrompt,
  onCopySettings,
  generatedImage,
  generationTime,
  prompt,
  style,
  platform,
}: AiControlsPanelProps) => {
  const [currentStep, setCurrentStep] = React.useState(0);

  React.useEffect(() => {
    let interval: number;
    if (isGenerating) {
      interval = setInterval(() => {
        setCurrentStep(prev => (prev + 1) % generationSteps.length);
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  return (
    <div className="space-y-4">
      {/* Generate Button */}
      <WorkspaceCard padding="lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            onClick={onGenerate}
            disabled={!canGenerate || isGenerating}
          >
            {isGenerating ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                {generationSteps[currentStep]}
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Generate Poster
                <span className="ml-2 text-caption opacity-70">Ctrl + Enter</span>
              </>
            )}
          </Button>
        </motion.div>
      </WorkspaceCard>

      {/* Generation Timeline */}
      {isGenerating && (
        <WorkspaceCard padding="md">
          <div className="space-y-2">
            {generationSteps.map((step, index) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  'flex items-center gap-3 p-2 rounded-lg',
                  index === currentStep ? 'bg-primary/10' : 'bg-card'
                )}
              >
                <div
                  className={cn(
                    'w-2 h-2 rounded-full',
                    index <= currentStep ? 'bg-primary' : 'bg-border'
                  )}
                />
                <span className={cn(
                  'text-small',
                  index <= currentStep ? 'text-primary' : 'text-text-muted'
                )}>
                  {step}
                </span>
              </motion.div>
            ))}
          </div>
        </WorkspaceCard>
      )}

      {/* Quick Actions */}
      {generatedImage && !isGenerating && (
        <>
          <WorkspaceCard padding="md">
            <WorkspaceSection title="Quick Actions" icon={<RefreshCw className="w-4 h-4" />}>
              <div className="space-y-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onRegenerate}
                  className="w-full"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Regenerate
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onRandomStyle}
                  className="w-full"
                >
                  <Shuffle className="w-4 h-4 mr-2" />
                  Random Style
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onRandomPrompt}
                  className="w-full"
                >
                  <Shuffle className="w-4 h-4 mr-2" />
                  Random Prompt
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onVariation}
                  className="w-full"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Create Variation
                </Button>
              </div>
            </WorkspaceSection>
          </WorkspaceCard>

          {/* Download */}
          <WorkspaceCard padding="md">
            <WorkspaceSection title="Export" icon={<Download className="w-4 h-4" />}>
              <div className="space-y-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onDownload?.('png')}
                  className="w-full"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download PNG
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onDownload?.('jpg')}
                  className="w-full"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download JPG
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onDownload?.('pdf')}
                  className="w-full"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </WorkspaceSection>
          </WorkspaceCard>

          {/* Copy Actions */}
          <WorkspaceCard padding="md">
            <WorkspaceSection title="Copy" icon={<Copy className="w-4 h-4" />}>
              <div className="space-y-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onCopyPrompt}
                  className="w-full"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copy Prompt
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onCopySettings}
                  className="w-full"
                >
                  <Copy className="w-4 h-4 mr-2" />
                  Copy Settings
                </Button>
              </div>
            </WorkspaceSection>
          </WorkspaceCard>

          {/* Image Information */}
          <WorkspaceCard padding="md">
            <WorkspaceSection title="Image Information" icon={<Info className="w-4 h-4" />}>
              <div className="space-y-3">
                {generationTime && (
                  <div className="flex justify-between">
                    <span className="text-caption text-text-muted">Generation Time</span>
                    <span className="text-small text-text-primary">{generationTime}s</span>
                  </div>
                )}
                {prompt && (
                  <div>
                    <div className="text-caption text-text-muted mb-1">Prompt</div>
                    <div className="text-small text-text-primary line-clamp-2">{prompt}</div>
                  </div>
                )}
                {style && (
                  <div className="flex justify-between">
                    <span className="text-caption text-text-muted">Style</span>
                    <span className="text-small text-text-primary capitalize">{style}</span>
                  </div>
                )}
                {platform && (
                  <div className="flex justify-between">
                    <span className="text-caption text-text-muted">Platform</span>
                    <span className="text-small text-text-primary capitalize">{platform}</span>
                  </div>
                )}
              </div>
            </WorkspaceSection>
          </WorkspaceCard>
        </>
      )}
    </div>
  );
});

AiControlsPanel.displayName = 'AiControlsPanel';
