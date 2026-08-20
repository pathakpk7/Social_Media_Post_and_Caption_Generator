import * as React from 'react';
import { motion } from 'framer-motion';
import { WorkspaceCard } from '@/components/workspace/workspace-card';
import { WorkspaceSection, WorkspaceDivider } from '@/components/workspace/workspace-section';
import { Select } from '@/components/forms/select';
import { Input } from '@/components/forms/input';
import { Textarea } from '@/components/forms/textarea';
import { ChevronDown, ChevronUp, Settings } from 'lucide-react';

interface StudioFormData {
  tone: string;
  language: string;
  audience: string;
  captionLength: string;
  emojiLevel: string;
  hashtagCount: string;
  callToAction: string;
  brandVoice?: string;
  customInstructions?: string;
  posterStyle: string;
  aspectRatio: string;
  theme: string;
}

interface StudioAdvancedOptionsProps {
  formData: StudioFormData;
  onChange: (data: Partial<StudioFormData>) => void;
}

export const StudioAdvancedOptions = ({ formData, onChange }: StudioAdvancedOptionsProps) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  const toneOptions = [
    { value: 'professional', label: 'Professional' },
    { value: 'casual', label: 'Casual' },
    { value: 'friendly', label: 'Friendly' },
    { value: 'humorous', label: 'Humorous' },
    { value: 'inspirational', label: 'Inspirational' },
    { value: 'urgent', label: 'Urgent' },
  ];

  const languageOptions = [
    { value: 'english', label: 'English' },
    { value: 'spanish', label: 'Spanish' },
    { value: 'french', label: 'French' },
    { value: 'german', label: 'German' },
    { value: 'portuguese', label: 'Portuguese' },
    { value: 'hindi', label: 'Hindi' },
  ];

  const audienceOptions = [
    { value: 'general', label: 'General' },
    { value: 'business', label: 'Business Professionals' },
    { value: 'students', label: 'Students' },
    { value: 'parents', label: 'Parents' },
    { value: 'teens', label: 'Teenagers' },
    { value: 'seniors', label: 'Seniors' },
  ];

  const lengthOptions = [
    { value: 'short', label: 'Short (1-2 sentences)' },
    { value: 'medium', label: 'Medium (3-5 sentences)' },
    { value: 'long', label: 'Long (6+ sentences)' },
  ];

  const emojiOptions = [
    { value: 'none', label: 'None' },
    { value: 'low', label: 'Low (1-2 emojis)' },
    { value: 'medium', label: 'Medium (3-5 emojis)' },
    { value: 'high', label: 'High (6+ emojis)' },
  ];

  const hashtagOptions = [
    { value: '3', label: '3 hashtags' },
    { value: '5', label: '5 hashtags' },
    { value: '10', label: '10 hashtags' },
    { value: '15', label: '15 hashtags' },
    { value: '20', label: '20 hashtags' },
  ];

  const styleOptions = [
    { value: 'minimal', label: 'Minimal' },
    { value: 'modern', label: 'Modern' },
    { value: 'luxury', label: 'Luxury' },
    { value: 'cyberpunk', label: 'Cyberpunk' },
    { value: 'corporate', label: 'Corporate' },
    { value: 'tech', label: 'Tech' },
    { value: 'dark', label: 'Dark' },
    { value: 'pastel', label: 'Pastel' },
    { value: 'nature', label: 'Nature' },
    { value: 'gradient', label: 'Gradient' },
    { value: 'glassmorphism', label: 'Glassmorphism' },
  ];

  const aspectRatioOptions = [
    { value: '1:1', label: 'Square (1:1)' },
    { value: '4:5', label: 'Portrait (4:5)' },
    { value: '16:9', label: 'Landscape (16:9)' },
    { value: '9:16', label: 'Story (9:16)' },
  ];

  const themeOptions = [
    { value: 'vibrant', label: 'Vibrant' },
    { value: 'muted', label: 'Muted' },
    { value: 'monochrome', label: 'Monochrome' },
    { value: 'warm', label: 'Warm' },
    { value: 'cool', label: 'Cool' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <WorkspaceCard padding="lg">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-card/50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <Settings className="w-5 h-5 text-text-muted" />
            <span className="text-title font-semibold text-text-primary">Advanced Options</span>
          </div>
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-text-muted" />
          ) : (
            <ChevronDown className="w-5 h-5 text-text-muted" />
          )}
        </button>

        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="pt-4 space-y-6"
          >
            {/* Caption Options */}
            <WorkspaceSection title="Caption Settings" description="Customize your caption generation">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                  label="Tone"
                  value={formData.tone}
                  onChange={(e) => onChange({ tone: e.target.value })}
                  options={toneOptions}
                />
                <Select
                  label="Language"
                  value={formData.language}
                  onChange={(e) => onChange({ language: e.target.value })}
                  options={languageOptions}
                />
                <Select
                  label="Audience"
                  value={formData.audience}
                  onChange={(e) => onChange({ audience: e.target.value })}
                  options={audienceOptions}
                />
                <Select
                  label="Length"
                  value={formData.captionLength}
                  onChange={(e) => onChange({ captionLength: e.target.value })}
                  options={lengthOptions}
                />
                <Select
                  label="Emoji Level"
                  value={formData.emojiLevel}
                  onChange={(e) => onChange({ emojiLevel: e.target.value })}
                  options={emojiOptions}
                />
                <Select
                  label="Hashtag Count"
                  value={formData.hashtagCount}
                  onChange={(e) => onChange({ hashtagCount: e.target.value })}
                  options={hashtagOptions}
                />
              </div>
              <div className="mt-4">
                <Input
                  label="Call to Action"
                  value={formData.callToAction}
                  onChange={(e) => onChange({ callToAction: e.target.value })}
                  placeholder="e.g., Link in bio, Shop now"
                />
              </div>
              <div className="mt-4">
                <Input
                  label="Brand Voice"
                  value={formData.brandVoice || ''}
                  onChange={(e) => onChange({ brandVoice: e.target.value })}
                  placeholder="e.g., Friendly, Professional, Bold"
                />
              </div>
              <div className="mt-4">
                <Textarea
                  label="Custom Instructions"
                  value={formData.customInstructions || ''}
                  onChange={(e) => onChange({ customInstructions: e.target.value })}
                  placeholder="Any specific requirements for your content..."
                  rows={3}
                />
              </div>
            </WorkspaceSection>

            <WorkspaceDivider />

            {/* Poster Options */}
            <WorkspaceSection title="Poster Settings" description="Customize your poster generation">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Select
                  label="Style"
                  value={formData.posterStyle}
                  onChange={(e) => onChange({ posterStyle: e.target.value })}
                  options={styleOptions}
                />
                <Select
                  label="Aspect Ratio"
                  value={formData.aspectRatio}
                  onChange={(e) => onChange({ aspectRatio: e.target.value })}
                  options={aspectRatioOptions}
                />
                <Select
                  label="Theme"
                  value={formData.theme}
                  onChange={(e) => onChange({ theme: e.target.value })}
                  options={themeOptions}
                />
              </div>
            </WorkspaceSection>
          </motion.div>
        )}
      </WorkspaceCard>
    </motion.div>
  );
};
