import { WorkspaceCard } from '@/components/workspace/workspace-card';
import { WorkspaceSection } from '@/components/workspace/workspace-section';
import { Instagram, Linkedin, Facebook, Twitter, Youtube, MessageCircle } from 'lucide-react';
import type { BrandKit } from '@/hooks/use-brand-kit';

interface BrandKitPreviewProps {
  brandKit: BrandKit;
}

const platformIcons = {
  instagram: Instagram,
  linkedin: Linkedin,
  facebook: Facebook,
  twitter: Twitter,
  youtube: Youtube,
  threads: MessageCircle,
};

export const BrandKitPreview = ({ brandKit }: BrandKitPreviewProps) => {
  const sampleCaption = `Discover amazing content from ${brandKit.name}! ${brandKit.defaultCTA ? brandKit.defaultCTA : 'Learn more at our website.'}`;

  return (
    <WorkspaceCard padding="lg">
      <WorkspaceSection 
        title="Live Preview" 
        description="See how your brand content will look"
      >
        <div className="space-y-6">
          {/* Color Palette Preview */}
          <div>
            <h4 className="text-small font-medium text-text-primary mb-3">Color Palette</h4>
            <div className="flex gap-3">
              <div className="flex-1">
                <div
                  className="h-20 rounded-lg border-2 border-border"
                  style={{ backgroundColor: brandKit.primaryColor }}
                />
                <p className="text-caption text-text-muted mt-1 text-center">Primary</p>
              </div>
              <div className="flex-1">
                <div
                  className="h-20 rounded-lg border-2 border-border"
                  style={{ backgroundColor: brandKit.secondaryColor }}
                />
                <p className="text-caption text-text-muted mt-1 text-center">Secondary</p>
              </div>
              <div className="flex-1">
                <div
                  className="h-20 rounded-lg border-2 border-border"
                  style={{ backgroundColor: brandKit.accentColor }}
                />
                <p className="text-caption text-text-muted mt-1 text-center">Accent</p>
              </div>
            </div>
          </div>

          {/* Instagram Post Preview */}
          <div>
            <h4 className="text-small font-medium text-text-primary mb-3">Instagram Post Preview</h4>
            <div className="bg-white rounded-xl border-2 border-slate-200 overflow-hidden max-w-md shadow-sm">
              {/* Header */}
              <div className="flex items-center gap-3 p-3 border-b border-slate-200 bg-slate-50">
                {brandKit.logo ? (
                  <img src={brandKit.logo} alt={brandKit.name} className="w-10 h-10 rounded-full object-cover" />
                ) : (
                  <div
                    className="w-10 h-10 rounded-full"
                    style={{ backgroundColor: brandKit.primaryColor }}
                  />
                )}
                <div>
                  <p className="text-small font-semibold text-slate-900">{brandKit.name}</p>
                  <p className="text-caption text-slate-600">{brandKit.businessCategory}</p>
                </div>
              </div>

              {/* Image Placeholder */}
              <div
                className="aspect-square flex items-center justify-center"
                style={{ backgroundColor: `${brandKit.primaryColor}20` }}
              >
                <div className="text-center">
                  <div
                    className="w-16 h-16 rounded-full mx-auto mb-2"
                    style={{ backgroundColor: brandKit.secondaryColor }}
                  />
                  <p className="text-small font-medium text-slate-700">Your poster here</p>
                </div>
              </div>

              {/* Caption */}
              <div className="p-3">
                <p className="text-body text-slate-900 whitespace-pre-wrap break-words">{sampleCaption}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {Object.entries(brandKit.socialHandles || {}).slice(0, 3).map(([platform, handle]) => {
                    const Icon = platformIcons[platform as keyof typeof platformIcons];
                    if (!Icon || !handle) return null;
                    return (
                      <span key={platform} className="text-caption font-medium text-slate-600">
                        {handle}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* LinkedIn Post Preview */}
          <div>
            <h4 className="text-small font-medium text-text-primary mb-3">LinkedIn Post Preview</h4>
            <div className="bg-white rounded-xl border-2 border-slate-200 overflow-hidden max-w-md shadow-sm">
              {/* Header */}
              <div className="flex items-center gap-3 p-3 border-b border-slate-200 bg-slate-50">
                {brandKit.logo ? (
                  <img src={brandKit.logo} alt={brandKit.name} className="w-12 h-12 rounded-full object-cover" />
                ) : (
                  <div
                    className="w-12 h-12 rounded-full"
                    style={{ backgroundColor: brandKit.primaryColor }}
                  />
                )}
                <div>
                  <p className="text-small font-semibold text-slate-900">{brandKit.name}</p>
                  <p className="text-caption text-slate-600">{brandKit.businessCategory} • Promoted</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-3">
                <p className="text-body text-slate-900 whitespace-pre-wrap break-words">{sampleCaption}</p>
                <p className="text-caption text-slate-600 mt-2">
                  {brandKit.website && (
                    <a href={brandKit.website} className="text-blue-600 font-medium hover:underline">
                      {brandKit.website}
                    </a>
                  )}
                </p>
              </div>

              {/* Image Placeholder */}
              <div
                className="aspect-video flex items-center justify-center"
                style={{ backgroundColor: `${brandKit.secondaryColor}20` }}
              >
                <p className="text-small font-medium text-slate-700">Your poster here</p>
              </div>
            </div>
          </div>

          {/* Brand Voice Sample */}
          <div>
            <h4 className="text-small font-medium text-text-primary mb-3">Brand Voice Sample</h4>
            <div
              className="p-4 rounded-xl border-2 border-border"
              style={{ backgroundColor: `${brandKit.primaryColor}10` }}
            >
              <p className="text-body text-gray-900 italic">
                "{brandKit.brandVoice} tone: This is how {brandKit.name} communicates with {brandKit.targetAudience || 'customers'}."
              </p>
            </div>
          </div>
        </div>
      </WorkspaceSection>
    </WorkspaceCard>
  );
};
