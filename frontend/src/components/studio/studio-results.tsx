import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WorkspaceCard } from '@/components/workspace/workspace-card';
import { WorkspaceSection } from '@/components/workspace/workspace-section';
import { cn } from '@/utils/cn';
import { FileText, Image, Layers, Smartphone } from 'lucide-react';

type ContentType = 'caption' | 'poster' | 'both';
type ResultTab = 'caption' | 'poster' | 'combined' | 'preview';

interface StudioResultsProps {
  caption: string | null;
  hashtags: string | null;
  image: string | null;
  platform: string;
  contentType: ContentType;
}

const platformPreviews = [
  { id: 'instagram', label: 'Instagram', icon: '📷', aspectRatio: 'aspect-square' },
  { id: 'linkedin', label: 'LinkedIn', icon: '💼', aspectRatio: 'aspect-[1.91/1]' },
  { id: 'facebook', label: 'Facebook', icon: '👥', aspectRatio: 'aspect-[1.91/1]' },
  { id: 'threads', label: 'Threads', icon: '💬', aspectRatio: 'aspect-square' },
  { id: 'x', label: 'X', icon: '✖️', aspectRatio: 'aspect-[16/9]' },
];

export const StudioResults = ({ caption, hashtags, image, platform }: StudioResultsProps) => {
  const [activeTab, setActiveTab] = React.useState<ResultTab>('combined');
  const [previewPlatform, setPreviewPlatform] = React.useState(platform);

  const tabs = [
    { id: 'caption' as ResultTab, label: 'Caption', icon: <FileText className="w-4 h-4" />, show: !!caption },
    { id: 'poster' as ResultTab, label: 'Poster', icon: <Image className="w-4 h-4" />, show: !!image },
    { id: 'combined' as ResultTab, label: 'Combined', icon: <Layers className="w-4 h-4" />, show: !!caption || !!image },
    { id: 'preview' as ResultTab, label: 'Live Preview', icon: <Smartphone className="w-4 h-4" />, show: !!caption || !!image },
  ].filter(tab => tab.show);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <WorkspaceCard padding="lg">
        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-lg text-small font-medium transition-all whitespace-nowrap',
                activeTab === tab.id
                  ? 'bg-primary text-white shadow-glow'
                  : 'bg-card text-text-muted hover:bg-card/80'
              )}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'caption' && caption && (
            <motion.div
              key="caption"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <WorkspaceSection title="Generated Caption" description="Your AI-generated caption">
                <div className="p-4 rounded-xl bg-card border-2 border-border">
                  <p className="text-body text-text-primary whitespace-pre-wrap">{caption}</p>
                  {hashtags && (
                    <div className="mt-4 pt-4 border-t border-border">
                      <p className="text-small text-primary font-medium">{hashtags}</p>
                    </div>
                  )}
                </div>
              </WorkspaceSection>
            </motion.div>
          )}

          {activeTab === 'poster' && image && (
            <motion.div
              key="poster"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <WorkspaceSection title="Generated Poster" description="Your AI-generated visual content">
                <div className="flex justify-center">
                  <img
                    src={image}
                    alt="Generated poster"
                    className="max-w-full h-auto rounded-xl shadow-lg"
                  />
                </div>
              </WorkspaceSection>
            </motion.div>
          )}

          {activeTab === 'combined' && (
            <motion.div
              key="combined"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {image && (
                <WorkspaceSection title="Poster" description="Visual content">
                  <div className="flex justify-center">
                    <img
                      src={image}
                      alt="Generated poster"
                      className="max-w-full h-auto rounded-xl shadow-lg max-h-96 object-contain"
                    />
                  </div>
                </WorkspaceSection>
              )}

              {caption && (
                <WorkspaceSection title="Caption" description="Text content">
                  <div className="p-4 rounded-xl bg-card border-2 border-border">
                    <p className="text-body text-text-primary whitespace-pre-wrap">{caption}</p>
                    {hashtags && (
                      <div className="mt-4 pt-4 border-t border-border">
                        <p className="text-small text-primary font-medium">{hashtags}</p>
                      </div>
                    )}
                  </div>
                </WorkspaceSection>
              )}
            </motion.div>
          )}

          {activeTab === 'preview' && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <WorkspaceSection title="Platform Preview" description="See how your content looks on different platforms">
                <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                  {platformPreviews.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setPreviewPlatform(p.id)}
                      className={cn(
                        'flex items-center gap-2 px-3 py-2 rounded-lg text-small font-medium transition-all whitespace-nowrap',
                        previewPlatform === p.id
                          ? 'bg-primary text-white'
                          : 'bg-card text-text-muted hover:bg-card/80'
                      )}
                    >
                      <span>{p.icon}</span>
                      {p.label}
                    </button>
                  ))}
                </div>

                <div className="flex justify-center p-8 rounded-xl bg-card border-2 border-border">
                  <div className={cn('max-w-md w-full', platformPreviews.find(p => p.id === previewPlatform)?.aspectRatio)}>
                    {image && (
                      <img
                        src={image}
                        alt="Preview"
                        className="w-full h-auto rounded-lg object-cover"
                      />
                    )}
                    {caption && (
                      <div className="p-4 bg-white rounded-b-lg border border-slate-200">
                        <p className="text-small font-medium text-slate-900 whitespace-pre-wrap break-words">{caption}</p>
                        {hashtags && (
                          <p className="text-small font-medium text-primary mt-2 break-words">{hashtags}</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </WorkspaceSection>
            </motion.div>
          )}
        </AnimatePresence>
      </WorkspaceCard>
    </motion.div>
  );
};
