import * as React from 'react';
import { motion } from 'framer-motion';
import { WorkspaceCard } from '@/components/workspace/workspace-card';
import { WorkspaceSection, WorkspaceDivider } from '@/components/workspace/workspace-section';
import { Input } from '@/components/forms/input';
import { Button } from '@/components/ui/button';
import { Palette, Type, Image as ImageIcon, Trash2, Plus } from 'lucide-react';

export interface BrandColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
}

export interface BrandTypography {
  heading: string;
  body: string;
  accent: string;
}

export interface BrandAssets {
  logo?: string;
  colors: BrandColors;
  typography: BrandTypography;
  voice: string;
  keywords: string[];
}

const defaultBrandAssets: BrandAssets = {
  colors: {
    primary: '#6366f1',
    secondary: '#8b5cf6',
    accent: '#ec4899',
    background: '#ffffff',
    text: '#1f2937',
  },
  typography: {
    heading: 'Inter',
    body: 'Inter',
    accent: 'Inter',
  },
  voice: 'Professional and friendly',
  keywords: [],
};

interface BrandKitProps {
  brandAssets?: BrandAssets;
  onUpdate?: (assets: BrandAssets) => void;
}

export const BrandKit = ({ brandAssets = defaultBrandAssets, onUpdate }: BrandKitProps) => {
  const [assets, setAssets] = React.useState<BrandAssets>(brandAssets);
  const [newKeyword, setNewKeyword] = React.useState('');

  const handleColorChange = (colorKey: keyof BrandColors, value: string) => {
    const updated = {
      ...assets,
      colors: { ...assets.colors, [colorKey]: value },
    };
    setAssets(updated);
    onUpdate?.(updated);
  };

  const handleTypographyChange = (type: keyof BrandTypography, value: string) => {
    const updated = {
      ...assets,
      typography: { ...assets.typography, [type]: value },
    };
    setAssets(updated);
    onUpdate?.(updated);
  };

  const handleVoiceChange = (value: string) => {
    const updated = { ...assets, voice: value };
    setAssets(updated);
    onUpdate?.(updated);
  };

  const handleAddKeyword = () => {
    if (newKeyword.trim() && !assets.keywords.includes(newKeyword.trim())) {
      const updated = {
        ...assets,
        keywords: [...assets.keywords, newKeyword.trim()],
      };
      setAssets(updated);
      onUpdate?.(updated);
      setNewKeyword('');
    }
  };

  const handleRemoveKeyword = (keyword: string) => {
    const updated = {
      ...assets,
      keywords: assets.keywords.filter(k => k !== keyword),
    };
    setAssets(updated);
    onUpdate?.(updated);
  };

  const colorLabels: Record<keyof BrandColors, string> = {
    primary: 'Primary',
    secondary: 'Secondary',
    accent: 'Accent',
    background: 'Background',
    text: 'Text',
  };

  return (
    <WorkspaceCard padding="lg">
      <WorkspaceSection 
        title="Brand Kit" 
        description="Define your brand identity for consistent content"
        icon={<Palette className="w-4 h-4" />}
      >
        {/* Brand Colors */}
        <div className="space-y-4">
          <h4 className="text-small font-medium text-text-primary flex items-center gap-2">
            <Palette className="w-4 h-4" />
            Brand Colors
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {(Object.keys(assets.colors) as Array<keyof BrandColors>).map((colorKey) => (
              <div key={colorKey} className="space-y-2">
                <label className="text-caption text-text-muted block">
                  {colorLabels[colorKey]}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={assets.colors[colorKey]}
                    onChange={(e) => handleColorChange(colorKey, e.target.value)}
                    className="w-10 h-10 rounded cursor-pointer border-0"
                  />
                  <input
                    type="text"
                    value={assets.colors[colorKey]}
                    onChange={(e) => handleColorChange(colorKey, e.target.value)}
                    className="flex-1 px-2 py-1 text-small bg-card border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <WorkspaceDivider />

        {/* Typography */}
        <div className="space-y-4">
          <h4 className="text-small font-medium text-text-primary flex items-center gap-2">
            <Type className="w-4 h-4" />
            Typography
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="text-caption text-text-muted block mb-1">Heading Font</label>
              <Input
                value={assets.typography.heading}
                onChange={(e) => handleTypographyChange('heading', e.target.value)}
                placeholder="Inter"
              />
            </div>
            <div>
              <label className="text-caption text-text-muted block mb-1">Body Font</label>
              <Input
                value={assets.typography.body}
                onChange={(e) => handleTypographyChange('body', e.target.value)}
                placeholder="Inter"
              />
            </div>
            <div>
              <label className="text-caption text-text-muted block mb-1">Accent Font</label>
              <Input
                value={assets.typography.accent}
                onChange={(e) => handleTypographyChange('accent', e.target.value)}
                placeholder="Inter"
              />
            </div>
          </div>
        </div>

        <WorkspaceDivider />

        {/* Brand Voice */}
        <div className="space-y-4">
          <h4 className="text-small font-medium text-text-primary">Brand Voice</h4>
          <textarea
            value={assets.voice}
            onChange={(e) => handleVoiceChange(e.target.value)}
            placeholder="Describe your brand voice (e.g., Professional and friendly, Bold and energetic, Warm and approachable)"
            rows={3}
            className="w-full px-4 py-3 rounded-lg bg-card border border-border text-body text-text-primary placeholder:text-text-muted resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        <WorkspaceDivider />

        {/* Brand Keywords */}
        <div className="space-y-4">
          <h4 className="text-small font-medium text-text-primary flex items-center gap-2">
            <ImageIcon className="w-4 h-4" />
            Brand Keywords
          </h4>
          <div className="flex gap-2">
            <Input
              value={newKeyword}
              onChange={(e) => setNewKeyword(e.target.value)}
              placeholder="Add keyword..."
              onKeyDown={(e) => e.key === 'Enter' && handleAddKeyword()}
            />
            <Button onClick={handleAddKeyword} size="icon">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {assets.keywords.map((keyword) => (
              <motion.div
                key={keyword}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-1 px-3 py-1.5 bg-primary/10 text-primary text-small rounded-full"
              >
                {keyword}
                <button
                  onClick={() => handleRemoveKeyword(keyword)}
                  className="hover:text-danger transition-colors"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </WorkspaceSection>
    </WorkspaceCard>
  );
};
