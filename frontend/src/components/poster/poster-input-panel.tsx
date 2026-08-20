import { memo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/utils/cn';
import { WorkspaceCard } from '@/components/workspace/workspace-card';
import { WorkspaceSection } from '@/components/workspace/workspace-section';
import { ImageUploadPanel } from '@/components/poster/image-upload-panel';
import { useBrandKit } from '@/hooks/use-brand-kit';
import {
  Sparkles,
  Palette,
  Monitor,
  Maximize,
  ChevronDown,
  ChevronUp,
  Briefcase,
  Layers,
  Wand2,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface PosterFormData {
  image: File | null;
  preview: string | null;
  prompt: string;
  platform: string;
  style: string;
  aspectRatio: string;
  theme: string;
  useBrandKit: boolean;
  brandKitId?: string;
  customInstructions?: string;
}

const styles = [
  { id: 'minimal', label: 'Minimal', icon: '⬜', description: 'Clean & whitespace-focused' },
  { id: 'modern', label: 'Modern', icon: '🔷', description: 'Contemporary typography' },
  { id: 'luxury', label: 'Luxury', icon: '💎', description: 'Gold accents & premium feel' },
  { id: 'cyberpunk', label: 'Cyberpunk', icon: '🤖', description: 'Neon glow & futuristic' },
  { id: 'corporate', label: 'Corporate', icon: '🏢', description: 'Clean professional layout' },
  { id: 'tech', label: 'Tech', icon: '💻', description: 'SaaS & digital aesthetics' },
  { id: 'dark', label: 'Dark', icon: '🌙', description: 'High contrast dark mode' },
  { id: 'pastel', label: 'Pastel', icon: '🎨', description: 'Soft muted color palettes' },
  { id: 'nature', label: 'Nature', icon: '🌿', description: 'Organic eco-friendly look' },
  { id: 'gradient', label: 'Gradient', icon: '🌈', description: 'Vibrant mesh gradients' },
  { id: 'glassmorphism', label: 'Glass', icon: '🪟', description: 'Blurred frosted glass' },
];

const formatCards = [
  { id: 'instagram-post', label: 'Instagram Post', sub: 'Square', icon: '📸', ratio: '1:1' },
  { id: 'instagram-story', label: 'Instagram Story', sub: 'Portrait', icon: '📱', ratio: '9:16' },
  { id: 'linkedin', label: 'LinkedIn Post', sub: 'Square / Landscape', icon: '💼', ratio: '1:1' },
  { id: 'twitter-header', label: 'X / Twitter Banner', sub: 'Landscape', icon: '🐦', ratio: '16:9' },
  { id: 'pinterest', label: 'Pinterest Pin', sub: 'Tall Portrait', icon: '📌', ratio: '2:3' },
];

const aspectRatios = [
  { id: '1:1', label: '1:1', description: 'Square' },
  { id: '4:5', label: '4:5', description: 'Portrait' },
  { id: '9:16', label: '9:16', description: 'Story' },
  { id: '16:9', label: '16:9', description: 'Landscape' },
  { id: '3:2', label: '3:2', description: 'Classic' },
];

const themes = [
  { id: 'vibrant', label: 'Vibrant', icon: '🎨' },
  { id: 'dark', label: 'Dark', icon: '🌙' },
  { id: 'light', label: 'Light', icon: '☀️' },
  { id: 'minimal', label: 'Minimal', icon: '⬜' },
  { id: 'brand', label: 'Brand Palette', icon: '🎯' },
];

const promptExamples = [
  'Launch announcement for a new AI productivity app with clean typography.',
  'Minimalist artisan coffee shop grand opening poster.',
  'Cyberpunk tech summit conference banner.',
  'Luxury Black Friday sale promo with gold elements.',
  'Summer music festival poster with vibrant gradients.',
];

interface PosterInputPanelProps {
  formData: PosterFormData;
  onChange: (data: Partial<PosterFormData>) => void;
  onImageUpload: (file: File) => void;
  onImageRemove: () => void;
  onImageReplace: (file: File) => void;
  onGenerate: () => void;
  isGenerating?: boolean;
}

export const PosterInputPanel = memo(({
  formData,
  onChange,
  onImageUpload,
  onImageRemove,
  onImageReplace,
  onGenerate,
  isGenerating = false,
}: PosterInputPanelProps) => {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const { brandKits } = useBrandKit();
  const activeBrandKit = brandKits[0]; // Active brand kit or fallback

  const wordCount = formData.prompt.trim() ? formData.prompt.trim().split(/\s+/).length : 0;
  const charCount = formData.prompt.length;

  return (
    <div className="space-y-5 text-text-primary">
      {/* Header */}
      <div className="p-4 rounded-2xl bg-card/60 border border-border/60 backdrop-blur-md shadow-sm">
        <div className="flex items-center gap-2.5 mb-1">
          <div className="p-2 rounded-xl bg-primary/15 text-primary">
            <Wand2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-title font-bold text-text-primary">Create with AI</h2>
            <p className="text-caption text-text-secondary">Turn an idea into a scroll-stopping visual.</p>
          </div>
        </div>
      </div>

      {/* 1. IDEA INPUT */}
      <WorkspaceCard padding="lg" className="border border-border/80 shadow-sm relative overflow-hidden">
        <WorkspaceSection
          title="1. What do you want to create?"
          description="Describe your poster idea and let AI turn your concept into a visual."
          icon={<Sparkles className="w-4 h-4 text-primary" />}
        >
          <div className="relative group">
            <textarea
              value={formData.prompt}
              onChange={(e) => onChange({ prompt: e.target.value })}
              placeholder="e.g. Launch announcement for my new AI productivity app..."
              className="w-full h-36 p-4 rounded-xl bg-background-surface/80 border border-border/80 text-body text-text-primary placeholder:text-text-muted/70 resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-inner"
              rows={4}
              aria-label="Poster prompt concept"
            />
            <div className="absolute bottom-3 right-3 text-[11px] text-text-muted bg-card/80 px-2 py-0.5 rounded-full border border-border/50">
              {wordCount} words | {charCount} chars
            </div>
          </div>
          
          <div className="mt-3">
            <p className="text-caption text-text-muted mb-2 font-medium">Quick Inspiration:</p>
            <div className="flex flex-wrap gap-1.5">
              {promptExamples.map((example) => (
                <motion.button
                  key={example}
                  type="button"
                  onClick={() => onChange({ prompt: example })}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-2.5 py-1 rounded-lg bg-card/80 border border-border/60 text-caption text-text-secondary hover:border-primary/60 hover:text-primary transition-colors text-left"
                >
                  {example.slice(0, 42)}...
                </motion.button>
              ))}
            </div>
          </div>
        </WorkspaceSection>
      </WorkspaceCard>

      {/* 2. IMAGE UPLOAD / REFERENCE POINT */}
      <WorkspaceCard padding="lg" className="border border-border/80 shadow-sm">
        <WorkspaceSection
          title="2. Reference Image (Optional)"
          description="Upload a logo, product photo, or inspiration image for AI vision guidance."
          icon={<Layers className="w-4 h-4 text-primary" />}
        >
          <ImageUploadPanel
            image={formData.image}
            preview={formData.preview}
            onUpload={onImageUpload}
            onRemove={onImageRemove}
            onReplace={onImageReplace}
          />
        </WorkspaceSection>
      </WorkspaceCard>

      {/* 3. FORMAT SELECTION */}
      <WorkspaceCard padding="lg" className="border border-border/80 shadow-sm">
        <WorkspaceSection
          title="3. Canvas Format"
          description="Select optimized dimensions for your destination channel."
          icon={<Monitor className="w-4 h-4 text-primary" />}
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {formatCards.map((fmt) => {
              const isSelected = formData.platform === fmt.id;
              return (
                <motion.button
                  key={fmt.id}
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onChange({ platform: fmt.id, aspectRatio: fmt.ratio })}
                  className={cn(
                    'p-3 rounded-xl border transition-all text-left relative overflow-hidden flex flex-col justify-between',
                    isSelected
                      ? 'border-primary bg-primary/10 text-primary shadow-sm font-semibold'
                      : 'border-border/70 bg-card/60 hover:border-border-hover text-text-secondary'
                  )}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xl">{fmt.icon}</span>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-slate-800 text-slate-300">
                      {fmt.ratio}
                    </span>
                  </div>
                  <div>
                    <div className="text-xs font-bold truncate">{fmt.label}</div>
                    <div className="text-[11px] text-text-muted">{fmt.sub}</div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </WorkspaceSection>
      </WorkspaceCard>

      {/* 4. VISUAL STYLE */}
      <WorkspaceCard padding="lg" className="border border-border/80 shadow-sm">
        <WorkspaceSection
          title="4. Visual Style"
          description="Choose the aesthetic direction for your AI generated poster graphic."
          icon={<Palette className="w-4 h-4 text-primary" />}
        >
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {styles.map((style) => {
              const isSelected = formData.style === style.id;
              return (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => onChange({ style: style.id })}
                  className={cn(
                    'p-2.5 rounded-xl border transition-all text-center flex flex-col items-center justify-center gap-1',
                    isSelected
                      ? 'border-primary bg-primary/15 text-primary font-bold shadow-sm'
                      : 'border-border/60 bg-card/50 hover:border-primary/40 text-text-secondary'
                  )}
                >
                  <span className="text-xl">{style.icon}</span>
                  <span className="text-[11px] truncate w-full">{style.label}</span>
                </button>
              );
            })}
          </div>
        </WorkspaceSection>
      </WorkspaceCard>

      {/* 5. BRAND KIT INTEGRATION */}
      <WorkspaceCard padding="lg" className="border border-border/80 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-primary" />
            <h3 className="text-small font-bold text-text-primary">5. Apply Brand Kit</h3>
          </div>
          <button
            type="button"
            onClick={() => onChange({ useBrandKit: !formData.useBrandKit })}
            className={cn(
              'w-11 h-6 rounded-full transition-colors relative p-0.5',
              formData.useBrandKit ? 'bg-primary' : 'bg-slate-700'
            )}
            aria-label="Toggle Brand Kit"
          >
            <motion.div
              animate={{ x: formData.useBrandKit ? 20 : 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className="w-5 h-5 rounded-full bg-white shadow-md flex items-center justify-center text-[10px]"
            >
              {formData.useBrandKit && <Check className="w-3 h-3 text-primary" />}
            </motion.div>
          </button>
        </div>

        {formData.useBrandKit && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="p-3 rounded-xl bg-primary/10 border border-primary/20 space-y-2 mt-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-text-primary">
                {activeBrandKit ? activeBrandKit.name : 'AI Social Studio Brand'}
              </span>
              <span className="text-[11px] text-primary font-medium px-2 py-0.5 rounded-full bg-primary/20">
                Active Brand
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-caption text-text-muted">Palette:</span>
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 rounded-full bg-indigo-500 border border-white/20" />
                <div className="w-4 h-4 rounded-full bg-cyan-400 border border-white/20" />
                <div className="w-4 h-4 rounded-full bg-pink-500 border border-white/20" />
              </div>
            </div>
          </motion.div>
        )}
      </WorkspaceCard>

      {/* 6. ADVANCED OPTIONS (COLLAPSIBLE) */}
      <WorkspaceCard padding="md" className="border border-border/80 shadow-sm">
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="w-full flex items-center justify-between py-1 px-2 text-small font-semibold text-text-secondary hover:text-text-primary transition-colors"
        >
          <div className="flex items-center gap-2">
            <Maximize className="w-4 h-4 text-primary" />
            <span>6. Advanced Options</span>
          </div>
          {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        <AnimatePresence>
          {showAdvanced && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-4 pt-4 mt-2 border-t border-border/60"
            >
              {/* Aspect Ratio Override */}
              <div>
                <label className="block text-caption font-medium text-text-muted mb-2">Aspect Ratio Override</label>
                <div className="flex flex-wrap gap-1.5">
                  {aspectRatios.map((ratio) => (
                    <button
                      key={ratio.id}
                      type="button"
                      onClick={() => onChange({ aspectRatio: ratio.id })}
                      className={cn(
                        'px-3 py-1.5 rounded-lg border text-xs font-medium transition-all',
                        formData.aspectRatio === ratio.id
                          ? 'border-primary bg-primary/10 text-primary font-bold'
                          : 'border-border/60 text-text-secondary hover:border-primary/40'
                      )}
                    >
                      {ratio.label} ({ratio.description})
                    </button>
                  ))}
                </div>
              </div>

              {/* Theme Selector */}
              <div>
                <label className="block text-caption font-medium text-text-muted mb-2">Color Theme</label>
                <div className="flex flex-wrap gap-2">
                  {themes.map((theme) => (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => onChange({ theme: theme.id })}
                      className={cn(
                        'px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center gap-1.5 transition-all',
                        formData.theme === theme.id
                          ? 'border-primary bg-primary/10 text-primary font-bold'
                          : 'border-border/60 text-text-secondary hover:border-primary/40'
                      )}
                    >
                      <span>{theme.icon}</span>
                      <span>{theme.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Instructions */}
              <div>
                <label className="block text-caption font-medium text-text-muted mb-1">Custom Design Directives</label>
                <input
                  type="text"
                  value={formData.customInstructions || ''}
                  onChange={(e) => onChange({ customInstructions: e.target.value })}
                  placeholder="e.g. Include bold high-contrast headline text..."
                  className="w-full h-10 px-3 rounded-xl bg-background-surface border border-border text-xs text-text-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </WorkspaceCard>

      {/* 7. PRIMARY GENERATE CTA */}
      <div className="pt-2">
        <Button
          variant="primary"
          size="lg"
          className="w-full py-4 text-body font-bold rounded-2xl bg-gradient-to-r from-primary via-indigo-500 to-secondary hover:from-primary/90 hover:to-secondary/90 shadow-xl shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={onGenerate}
          disabled={isGenerating}
        >
          {isGenerating ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Generating AI Poster...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5" />
              <span>Generate Poster</span>
              <span className="ml-2 text-caption opacity-80 font-normal">Ctrl + Enter</span>
            </div>
          )}
        </Button>
      </div>
    </div>
  );
});

PosterInputPanel.displayName = 'PosterInputPanel';
