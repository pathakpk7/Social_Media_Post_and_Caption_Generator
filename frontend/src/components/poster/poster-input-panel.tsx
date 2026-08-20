import { memo } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { WorkspaceCard } from '@/components/workspace/workspace-card';
import { WorkspaceSection } from '@/components/workspace/workspace-section';
import { ImageUploadPanel } from '@/components/poster/image-upload-panel';
import { Palette, Monitor, Maximize, Sun } from 'lucide-react';

export interface PosterFormData {
  image: File | null;
  preview: string | null;
  prompt: string;
  platform: string;
  style: string;
  aspectRatio: string;
  theme: string;
}

const styles = [
  { id: 'minimal', label: 'Minimal', icon: '⬜', description: 'Clean and simple' },
  { id: 'modern', label: 'Modern', icon: '🔷', description: 'Contemporary design' },
  { id: 'luxury', label: 'Luxury', icon: '💎', description: 'Premium feel' },
  { id: 'cyberpunk', label: 'Cyberpunk', icon: '🤖', description: 'Futuristic' },
  { id: 'corporate', label: 'Corporate', icon: '🏢', description: 'Professional' },
  { id: 'tech', label: 'Tech', icon: '💻', description: 'Technology' },
  { id: 'dark', label: 'Dark', icon: '🌙', description: 'Dark mode' },
  { id: 'pastel', label: 'Pastel', icon: '🎨', description: 'Soft colors' },
  { id: 'nature', label: 'Nature', icon: '🌿', description: 'Organic' },
  { id: 'gradient', label: 'Gradient', icon: '🌈', description: 'Colorful' },
  { id: 'glassmorphism', label: 'Glass', icon: '🪟', description: 'Glass effect' },
];

const platforms = [
  { id: 'instagram-post', label: 'Instagram Post', icon: '📱', aspectRatio: '1:1' },
  { id: 'instagram-story', label: 'Instagram Story', icon: '📱', aspectRatio: '9:16' },
  { id: 'facebook', label: 'Facebook', icon: '👥', aspectRatio: '1:1' },
  { id: 'linkedin', label: 'LinkedIn', icon: '💼', aspectRatio: '1:1' },
  { id: 'pinterest', label: 'Pinterest', icon: '📌', aspectRatio: '2:3' },
  { id: 'youtube-thumbnail', label: 'YouTube Thumbnail', icon: '▶️', aspectRatio: '16:9' },
  { id: 'twitter-header', label: 'Twitter Header', icon: '🐦', aspectRatio: '3:1' },
];

const aspectRatios = [
  { id: '1:1', label: '1:1', description: 'Square' },
  { id: '4:5', label: '4:5', description: 'Portrait' },
  { id: '9:16', label: '9:16', description: 'Story' },
  { id: '16:9', label: '16:9', description: 'Landscape' },
  { id: '3:2', label: '3:2', description: 'Classic' },
];

const themes = [
  { id: 'dark', label: 'Dark', icon: '🌙' },
  { id: 'light', label: 'Light', icon: '☀️' },
  { id: 'vibrant', label: 'Vibrant', icon: '🎨' },
  { id: 'minimal', label: 'Minimal', icon: '⬜' },
  { id: 'brand', label: 'Brand Colors', icon: '🎯' },
];

const promptExamples = [
  'Create a modern product launch poster.',
  'Minimal Instagram advertisement.',
  'Professional LinkedIn marketing banner.',
  'Luxury fashion promotional poster.',
  'Tech startup announcement.',
];

interface PosterInputPanelProps {
  formData: PosterFormData;
  onChange: (data: Partial<PosterFormData>) => void;
  onImageUpload: (file: File) => void;
  onImageRemove: () => void;
  onImageReplace: (file: File) => void;
}

export const PosterInputPanel = memo(({
  formData,
  onChange,
  onImageUpload,
  onImageRemove,
  onImageReplace,
}: PosterInputPanelProps) => {
  const handleExampleClick = (example: string) => {
    onChange({ prompt: example });
  };

  return (
    <div className="space-y-4">
      {/* Image Upload */}
      <ImageUploadPanel
        image={formData.image}
        preview={formData.preview}
        onUpload={onImageUpload}
        onRemove={onImageRemove}
        onReplace={onImageReplace}
      />

      {/* Prompt Input */}
      <WorkspaceCard padding="lg">
        <WorkspaceSection
          title="Creative Prompt"
          description="Describe the poster you want AI to create"
        >
          <textarea
            value={formData.prompt}
            onChange={(e) => onChange({ prompt: e.target.value })}
            placeholder="Describe the poster you want AI to create..."
            className="w-full h-32 p-4 rounded-lg bg-card border border-border text-body text-text-primary placeholder:text-text-muted resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
            rows={4}
          />
          
          <div className="mt-3">
            <p className="text-caption text-text-muted mb-2">Quick examples:</p>
            <div className="flex flex-wrap gap-2">
              {promptExamples.map((example) => (
                <motion.button
                  key={example}
                  type="button"
                  onClick={() => handleExampleClick(example)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-3 py-1.5 rounded-lg bg-card border border-border text-caption text-text-secondary hover:border-primary hover:text-primary transition-colors"
                >
                  {example}
                </motion.button>
              ))}
            </div>
          </div>
        </WorkspaceSection>
      </WorkspaceCard>

      {/* Platform Presets */}
      <WorkspaceCard padding="lg">
        <WorkspaceSection
          title="Platform Preset"
          description="Auto-sets aspect ratio for your target platform"
          icon={<Monitor className="w-4 h-4" />}
        >
          <div className="grid grid-cols-2 gap-2">
            {platforms.map((platform) => (
              <button
                key={platform.id}
                type="button"
                onClick={() => {
                  onChange({ platform: platform.id, aspectRatio: platform.aspectRatio });
                }}
                className={cn(
                  'p-3 rounded-lg border-2 transition-all text-left',
                  formData.platform === platform.id
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-border-hover text-text-secondary'
                )}
              >
                <div className="text-xl mb-1">{platform.icon}</div>
                <div className="text-small font-medium">{platform.label}</div>
                <div className="text-caption text-text-muted">{platform.aspectRatio}</div>
              </button>
            ))}
          </div>
        </WorkspaceSection>
      </WorkspaceCard>

      {/* Style Options */}
      <WorkspaceCard padding="lg">
        <WorkspaceSection
          title="Poster Style"
          description="Choose the visual style for your poster"
          icon={<Palette className="w-4 h-4" />}
        >
          <div className="grid grid-cols-3 gap-2">
            {styles.map((style) => (
              <button
                key={style.id}
                type="button"
                onClick={() => onChange({ style: style.id })}
                className={cn(
                  'p-3 rounded-lg border-2 transition-all text-center',
                  formData.style === style.id
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-border-hover text-text-secondary'
                )}
              >
                <div className="text-2xl mb-1">{style.icon}</div>
                <div className="text-caption font-medium">{style.label}</div>
              </button>
            ))}
          </div>
        </WorkspaceSection>
      </WorkspaceCard>

      {/* Aspect Ratio */}
      <WorkspaceCard padding="lg">
        <WorkspaceSection
          title="Aspect Ratio"
          description="Customize the poster dimensions"
          icon={<Maximize className="w-4 h-4" />}
        >
          <div className="flex flex-wrap gap-2">
            {aspectRatios.map((ratio) => (
              <button
                key={ratio.id}
                type="button"
                onClick={() => onChange({ aspectRatio: ratio.id })}
                className={cn(
                  'px-4 py-2 rounded-lg border-2 transition-all',
                  formData.aspectRatio === ratio.id
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-border-hover text-text-secondary'
                )}
              >
                <div className="text-small font-medium">{ratio.label}</div>
                <div className="text-caption text-text-muted">{ratio.description}</div>
              </button>
            ))}
          </div>
        </WorkspaceSection>
      </WorkspaceCard>

      {/* Theme Picker */}
      <WorkspaceCard padding="lg">
        <WorkspaceSection
          title="Theme"
          description="Choose the color theme"
          icon={<Sun className="w-4 h-4" />}
        >
          <div className="flex flex-wrap gap-2">
            {themes.map((theme) => (
              <button
                key={theme.id}
                type="button"
                onClick={() => onChange({ theme: theme.id })}
                className={cn(
                  'px-4 py-2 rounded-lg border-2 transition-all flex items-center gap-2',
                  formData.theme === theme.id
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-border-hover text-text-secondary'
                )}
              >
                <span className="text-xl">{theme.icon}</span>
                <span className="text-small font-medium">{theme.label}</span>
              </button>
            ))}
          </div>
        </WorkspaceSection>
      </WorkspaceCard>
    </div>
  );
});

PosterInputPanel.displayName = 'PosterInputPanel';
