import * as React from 'react';
import { WorkspaceCard } from '@/components/workspace/workspace-card';
import { WorkspaceSection } from '@/components/workspace/workspace-section';
import { Input } from '@/components/forms/input';
import { Button } from '@/components/ui/button';
import { ColorPicker } from '@/components/brand-kit/color-picker';
import { ImageUploadPanel } from '@/components/poster/image-upload-panel';
import type { BrandKit } from '@/hooks/use-brand-kit';

interface BrandKitFormProps {
  data?: Partial<BrandKit>;
  onChange?: (data: Partial<BrandKit>) => void;
  onSubmit?: (data: BrandKit) => void;
  submitLabel?: string;
}

const brandVoices = [
  'Professional',
  'Luxury',
  'Minimal',
  'Corporate',
  'Friendly',
  'Funny',
  'Bold',
  'Educational',
  'Custom',
];

const businessCategories = [
  'Technology',
  'Fashion',
  'Food & Beverage',
  'Health & Fitness',
  'Education',
  'Entertainment',
  'Finance',
  'Travel',
  'Real Estate',
  'Automotive',
  'Beauty',
  'Sports',
  'Music',
  'Art & Design',
  'Other',
];

const emojiLevels = ['none', 'low', 'medium', 'high'];
const hashtagCounts = ['3', '5', '10', '15', '20', '30'];
const captionLengths = ['short', 'medium', 'long'];
const posterStyles = ['minimal', 'modern', 'luxury', 'cyberpunk', 'corporate', 'tech', 'dark', 'pastel', 'nature', 'gradient'];

export const BrandKitForm = ({ data, onChange, onSubmit, submitLabel = 'Save Brand Kit' }: BrandKitFormProps) => {
  const [formData, setFormData] = React.useState<Partial<BrandKit>>(
    data || {
      name: '',
      primaryColor: '#6366f1',
      secondaryColor: '#8b5cf6',
      accentColor: '#ec4899',
      brandVoice: 'Professional',
      businessCategory: 'Technology',
      targetAudience: 'General',
      defaultCTA: '',
      defaultEmojiLevel: 'medium',
      defaultHashtagCount: '5',
      preferredCaptionLength: 'medium',
      defaultPosterStyle: 'modern',
      socialHandles: {},
    }
  );

  const [logo, setLogo] = React.useState<File | null>(null);
  const [logoPreview, setLogoPreview] = React.useState<string | null>(data?.logo || null);

  const handleChange = (field: keyof BrandKit, value: any) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
    onChange?.(updated);
  };

  const handleSocialHandleChange = (platform: string, value: string) => {
    const updated = {
      ...formData,
      socialHandles: { ...formData.socialHandles, [platform]: value },
    };
    setFormData(updated);
    onChange?.(updated);
  };

  const handleLogoUpload = (file: File) => {
    setLogo(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setLogoPreview(reader.result as string);
      handleChange('logo', reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleLogoRemove = () => {
    setLogo(null);
    setLogoPreview(null);
    handleChange('logo', undefined);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name?.trim()) return;
    
    const brandKit: BrandKit = {
      id: data?.id || Date.now().toString(),
      name: formData.name,
      logo: formData.logo,
      primaryColor: formData.primaryColor || '#6366f1',
      secondaryColor: formData.secondaryColor || '#8b5cf6',
      accentColor: formData.accentColor || '#ec4899',
      brandVoice: formData.brandVoice || 'Professional',
      website: formData.website,
      email: formData.email,
      phone: formData.phone,
      socialHandles: formData.socialHandles || {},
      businessCategory: formData.businessCategory || 'Technology',
      targetAudience: formData.targetAudience || 'General',
      defaultCTA: formData.defaultCTA || '',
      defaultEmojiLevel: formData.defaultEmojiLevel || 'medium',
      defaultHashtagCount: formData.defaultHashtagCount || '5',
      preferredCaptionLength: formData.preferredCaptionLength || 'medium',
      defaultPosterStyle: formData.defaultPosterStyle || 'modern',
      preferredFonts: formData.preferredFonts,
      createdAt: data?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    onSubmit?.(brandKit);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Info */}
      <WorkspaceCard padding="lg">
        <WorkspaceSection title="Basic Information" description="Brand identity details">
          <div className="space-y-4">
            <Input
              label="Brand Name"
              value={formData.name || ''}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Enter your brand name"
              required
            />

            {/* Logo Upload */}
            <div>
              <label className="text-small font-medium text-text-primary mb-2 block">
                Brand Logo
              </label>
              <ImageUploadPanel
                image={logo}
                preview={logoPreview}
                onUpload={handleLogoUpload}
                onRemove={handleLogoRemove}
                onReplace={handleLogoUpload}
              />
            </div>
          </div>
        </WorkspaceSection>
      </WorkspaceCard>

      {/* Brand Colors */}
      <WorkspaceCard padding="lg">
        <WorkspaceSection title="Brand Colors" description="Define your brand color palette">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ColorPicker
              label="Primary Color"
              value={formData.primaryColor || '#6366f1'}
              onChange={(color) => handleChange('primaryColor', color)}
            />
            <ColorPicker
              label="Secondary Color"
              value={formData.secondaryColor || '#8b5cf6'}
              onChange={(color) => handleChange('secondaryColor', color)}
            />
            <ColorPicker
              label="Accent Color"
              value={formData.accentColor || '#ec4899'}
              onChange={(color) => handleChange('accentColor', color)}
            />
          </div>
        </WorkspaceSection>
      </WorkspaceCard>

      {/* Brand Voice & Category */}
      <WorkspaceCard padding="lg">
        <WorkspaceSection title="Brand Voice" description="How your brand speaks to customers">
          <div className="space-y-4">
            <div>
              <label className="text-small font-medium text-text-primary mb-2 block">
                Brand Voice
              </label>
              <select
                value={formData.brandVoice || 'Professional'}
                onChange={(e) => handleChange('brandVoice', e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-card border-2 border-border text-body text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                {brandVoices.map(voice => (
                  <option key={voice} value={voice}>{voice}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-small font-medium text-text-primary mb-2 block">
                Business Category
              </label>
              <select
                value={formData.businessCategory || 'Technology'}
                onChange={(e) => handleChange('businessCategory', e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-card border-2 border-border text-body text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                {businessCategories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <Input
              label="Target Audience"
              value={formData.targetAudience || ''}
              onChange={(e) => handleChange('targetAudience', e.target.value)}
              placeholder="e.g., Young professionals, Parents, Students"
            />
          </div>
        </WorkspaceSection>
      </WorkspaceCard>

      {/* Contact Information */}
      <WorkspaceCard padding="lg">
        <WorkspaceSection title="Contact Information" description="Business contact details">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Website"
              value={formData.website || ''}
              onChange={(e) => handleChange('website', e.target.value)}
              placeholder="https://yourwebsite.com"
            />
            <Input
              label="Email"
              type="email"
              value={formData.email || ''}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="contact@brand.com"
            />
            <Input
              label="Phone"
              value={formData.phone || ''}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="+1 234 567 890"
            />
          </div>
        </WorkspaceSection>
      </WorkspaceCard>

      {/* Social Handles */}
      <WorkspaceCard padding="lg">
        <WorkspaceSection title="Social Media Handles" description="Your social media profiles">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Instagram"
              value={formData.socialHandles?.instagram || ''}
              onChange={(e) => handleSocialHandleChange('instagram', e.target.value)}
              placeholder="@yourbrand"
            />
            <Input
              label="LinkedIn"
              value={formData.socialHandles?.linkedin || ''}
              onChange={(e) => handleSocialHandleChange('linkedin', e.target.value)}
              placeholder="company/yourbrand"
            />
            <Input
              label="Facebook"
              value={formData.socialHandles?.facebook || ''}
              onChange={(e) => handleSocialHandleChange('facebook', e.target.value)}
              placeholder="yourbrand"
            />
            <Input
              label="Twitter/X"
              value={formData.socialHandles?.twitter || ''}
              onChange={(e) => handleSocialHandleChange('twitter', e.target.value)}
              placeholder="@yourbrand"
            />
            <Input
              label="YouTube"
              value={formData.socialHandles?.youtube || ''}
              onChange={(e) => handleSocialHandleChange('youtube', e.target.value)}
              placeholder="@yourbrand"
            />
            <Input
              label="Pinterest"
              value={formData.socialHandles?.pinterest || ''}
              onChange={(e) => handleSocialHandleChange('pinterest', e.target.value)}
              placeholder="@yourbrand"
            />
          </div>
        </WorkspaceSection>
      </WorkspaceCard>

      {/* Default Content Settings */}
      <WorkspaceCard padding="lg">
        <WorkspaceSection title="Default Content Settings" description="AI generation preferences">
          <div className="space-y-4">
            <Input
              label="Default Call to Action"
              value={formData.defaultCTA || ''}
              onChange={(e) => handleChange('defaultCTA', e.target.value)}
              placeholder="e.g., Shop now, Learn more, Sign up"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-small font-medium text-text-primary mb-2 block">
                  Default Emoji Level
                </label>
                <select
                  value={formData.defaultEmojiLevel || 'medium'}
                  onChange={(e) => handleChange('defaultEmojiLevel', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-card border-2 border-border text-body text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  {emojiLevels.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-small font-medium text-text-primary mb-2 block">
                  Default Hashtag Count
                </label>
                <select
                  value={formData.defaultHashtagCount || '5'}
                  onChange={(e) => handleChange('defaultHashtagCount', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-card border-2 border-border text-body text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  {hashtagCounts.map(count => (
                    <option key={count} value={count}>{count}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-small font-medium text-text-primary mb-2 block">
                  Preferred Caption Length
                </label>
                <select
                  value={formData.preferredCaptionLength || 'medium'}
                  onChange={(e) => handleChange('preferredCaptionLength', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-card border-2 border-border text-body text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  {captionLengths.map(length => (
                    <option key={length} value={length}>{length}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-small font-medium text-text-primary mb-2 block">
                  Default Poster Style
                </label>
                <select
                  value={formData.defaultPosterStyle || 'modern'}
                  onChange={(e) => handleChange('defaultPosterStyle', e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-card border-2 border-border text-body text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  {posterStyles.map(style => (
                    <option key={style} value={style}>{style}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </WorkspaceSection>
      </WorkspaceCard>

      {/* Submit Button */}
      <Button type="submit" size="lg" className="w-full">
        {submitLabel}
      </Button>
    </form>
  );
};
