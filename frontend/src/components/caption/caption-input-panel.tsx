import * as React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { WorkspaceCard } from "@/components/workspace/workspace-card";
import { Textarea } from "@/components/forms/textarea";
import {
  WorkspaceSection,
  WorkspaceDivider,
} from "@/components/workspace/workspace-section";

import { Input } from '@/components/forms/input';

import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';

export interface CaptionFormData {
  keywords: string;
  platform: string;
  tone: string;
  language: string;
  audience: string;
  captionLength: string;
  emojiLevel: string;
  hashtagCount: string;
  callToAction: string;
  brandVoice?: string;
  customInstructions?: string;
}

const platforms = [
  { id: 'instagram', label: 'Instagram', icon: '📸' },
  { id: 'linkedin', label: 'LinkedIn', icon: '💼' },
  { id: 'facebook', label: 'Facebook', icon: '👥' },
  { id: 'twitter', label: 'X (Twitter)', icon: '🐦' },
  { id: 'threads', label: 'Threads', icon: '🧵' },
  { id: 'youtube', label: 'YouTube', icon: '📺' },
  { id: 'pinterest', label: 'Pinterest', icon: '📌' },
];

const tones = [
  { id: 'professional', label: 'Professional', icon: '👔' },
  { id: 'funny', label: 'Funny', icon: '😄' },
  { id: 'casual', label: 'Casual', icon: '🎉' },
  { id: 'luxury', label: 'Luxury', icon: '✨' },
  { id: 'inspirational', label: 'Inspirational', icon: '💡' },
  { id: 'educational', label: 'Educational', icon: '📚' },
  { id: 'marketing', label: 'Marketing', icon: '📢' },
  { id: 'storytelling', label: 'Storytelling', icon: '📖' },
  { id: 'minimal', label: 'Minimal', icon: '⬜' },
];

const captionLengths = [
  { id: 'short', label: 'Short', description: '1-2 sentences' },
  { id: 'medium', label: 'Medium', description: '3-4 sentences' },
  { id: 'long', label: 'Long', description: '5+ sentences' },
];

const emojiLevels = [
  { id: 'none', label: 'None', count: 0 },
  { id: 'low', label: 'Low', count: 2 },
  { id: 'medium', label: 'Medium', count: 5 },
  { id: 'high', label: 'High', count: 10 },
];

const hashtagOptions = [
  { id: '0', label: '0', count: 0 },
  { id: '3', label: '3', count: 3 },
  { id: '5', label: '5', count: 5 },
  { id: '10', label: '10', count: 10 },
  { id: '15', label: '15', count: 15 },
];

const templates = [
  { id: 'reel', label: 'Instagram Reel', keywords: 'instagram reel viral trending' },
  { id: 'carousel', label: 'Instagram Carousel', keywords: 'instagram carousel swipe save' },
  { id: 'product', label: 'Product Launch', keywords: 'new product launch exclusive offer' },
  { id: 'portfolio', label: 'Portfolio Showcase', keywords: 'portfolio work creative design' },
  { id: 'startup', label: 'Startup Announcement', keywords: 'startup launch innovation tech' },
  { id: 'photography', label: 'Photography', keywords: 'photography photo shoot capture' },
  { id: 'travel', label: 'Travel', keywords: 'travel adventure explore destination' },
  { id: 'fitness', label: 'Fitness', keywords: 'fitness workout gym health' },
  { id: 'coffee', label: 'Coffee', keywords: 'coffee cafe morning brew' },
  { id: 'coding', label: 'Coding', keywords: 'coding programming developer tech' },
  { id: 'business', label: 'Business', keywords: 'business entrepreneur growth success' },
  { id: 'marketing', label: 'Marketing', keywords: 'marketing digital marketing strategy' },
  { id: 'education', label: 'Education', keywords: 'education learning knowledge study' },
];

interface CaptionInputPanelProps {
  onGenerate: (data: CaptionFormData) => void;
  isGenerating: boolean;
}

export const CaptionInputPanel = ({ onGenerate, isGenerating }: CaptionInputPanelProps) => {
  const [formData, setFormData] = React.useState<CaptionFormData>({
    keywords: '',
    platform: 'instagram',
    tone: 'professional',
    language: 'english',
    audience: 'general',
    captionLength: 'medium',
    emojiLevel: 'medium',
    hashtagCount: '5',
    callToAction: '',
    brandVoice: '',
    customInstructions: '',
  });

  const handleTemplateClick = (template: typeof templates[0]) => {
    setFormData(prev => ({ ...prev, keywords: template.keywords }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <WorkspaceCard padding="lg">
        <WorkspaceSection title="Quick Templates" description="Click to auto-fill keywords">
          <div className="flex flex-wrap gap-2">
            {templates.map((template) => (
              <motion.button
                key={template.id}
                type="button"
                onClick={() => handleTemplateClick(template)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-3 py-1.5 rounded-lg bg-card border border-border text-small text-text-secondary hover:border-primary hover:text-primary transition-colors"
              >
                {template.label}
              </motion.button>
            ))}
          </div>
        </WorkspaceSection>

        <WorkspaceDivider />

        <WorkspaceSection title="Keywords" description="Enter your main keywords or topic">
          <Input
            value={formData.keywords}
            onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
            placeholder="e.g., AI technology, digital marketing, social media growth"
            required
          />
        </WorkspaceSection>

        <WorkspaceDivider />

        <WorkspaceSection title="Platform" description="Select your target platform">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {platforms.map((platform) => (
              <button
                key={platform.id}
                type="button"
                onClick={() => setFormData({ ...formData, platform: platform.id })}
                className={cn(
                  'p-3 rounded-lg border-2 transition-all text-left',
                  formData.platform === platform.id
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-border-hover text-text-secondary'
                )}
              >
                <div className="text-2xl mb-1">{platform.icon}</div>
                <div className="text-small font-medium">{platform.label}</div>
              </button>
            ))}
          </div>
        </WorkspaceSection>

        <WorkspaceDivider />

        <WorkspaceSection title="Tone" description="Choose the tone of your caption">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {tones.map((tone) => (
              <button
                key={tone.id}
                type="button"
                onClick={() => setFormData({ ...formData, tone: tone.id })}
                className={cn(
                  'p-3 rounded-lg border-2 transition-all text-left',
                  formData.tone === tone.id
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-border-hover text-text-secondary'
                )}
              >
                <div className="text-2xl mb-1">{tone.icon}</div>
                <div className="text-small font-medium">{tone.label}</div>
              </button>
            ))}
          </div>
        </WorkspaceSection>

        <WorkspaceDivider />

        <div className="grid md:grid-cols-2 gap-6">
          <WorkspaceSection title="Caption Length" description="How long should the caption be?">
            <div className="space-y-2">
              {captionLengths.map((length) => (
                <button
                  key={length.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, captionLength: length.id })}
                  className={cn(
                    'w-full p-3 rounded-lg border-2 transition-all text-left',
                    formData.captionLength === length.id
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border hover:border-border-hover text-text-secondary'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-small font-medium">{length.label}</span>
                    <span className="text-caption text-text-muted">{length.description}</span>
                  </div>
                </button>
              ))}
            </div>
          </WorkspaceSection>

          <WorkspaceSection title="Emoji Level" description="How many emojis to include?">
            <div className="space-y-2">
              {emojiLevels.map((level) => (
                <button
                  key={level.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, emojiLevel: level.id })}
                  className={cn(
                    'w-full p-3 rounded-lg border-2 transition-all text-left',
                    formData.emojiLevel === level.id
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border hover:border-border-hover text-text-secondary'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-small font-medium">{level.label}</span>
                    <span className="text-caption text-text-muted">{level.count} emojis</span>
                  </div>
                </button>
              ))}
            </div>
          </WorkspaceSection>
        </div>

        <WorkspaceDivider />

        <WorkspaceSection title="Hashtags" description="Number of hashtags to generate">
          <div className="flex flex-wrap gap-2">
            {hashtagOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setFormData({ ...formData, hashtagCount: option.id })}
                className={cn(
                  'w-12 h-12 rounded-lg border-2 transition-all flex items-center justify-center',
                  formData.hashtagCount === option.id
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-border-hover text-text-secondary'
                )}
              >
                <span className="text-small font-medium">{option.label}</span>
              </button>
            ))}
          </div>
        </WorkspaceSection>

        <WorkspaceDivider />

        <div className="grid md:grid-cols-2 gap-4">
          <Input
            label="Call to Action"
            value={formData.callToAction}
            onChange={(e) => setFormData({ ...formData, callToAction: e.target.value })}
            placeholder="e.g., Link in bio, Shop now, Learn more"
          />
          <Input
            label="Language"
            value={formData.language}
            onChange={(e) => setFormData({ ...formData, language: e.target.value })}
            placeholder="e.g., English, Spanish, French"
          />
        </div>

        <WorkspaceDivider />

        <Input
          label="Brand Voice (Optional)"
          value={formData.brandVoice}
          onChange={(e) => setFormData({ ...formData, brandVoice: e.target.value })}
          placeholder="e.g., Friendly, Bold, Sophisticated"
        />

       <Textarea
        label="Custom Instructions (Optional)"
        value={formData.customInstructions}
        onChange={(e) =>
          setFormData({
            ...formData,
            customInstructions: e.target.value,
          })
        }
        placeholder="Any additional instructions for the AI"
        rows={3}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            disabled={isGenerating || !formData.keywords}
          >
            {isGenerating ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Generate Caption
                <span className="ml-2 text-caption opacity-70">Ctrl + Enter</span>
              </>
            )}
          </Button>
        </motion.div>
      </WorkspaceCard>
    </form>
  );
};
