import { motion } from 'framer-motion';
import { WorkspaceCard } from '@/components/workspace/workspace-card';
import { WorkspaceSection, WorkspaceDivider } from '@/components/workspace/workspace-section';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight, FileText, Image, Layers } from 'lucide-react';

type ContentType = 'caption' | 'poster' | 'both';

interface StudioContentTypeSelectorProps {
  contentType: ContentType;
  onChange: (contentType: ContentType) => void;
  onNext: () => void;
  onBack: () => void;
}

const contentTypes = [
  { 
    id: 'caption' as ContentType, 
    label: 'Caption Only', 
    icon: <FileText className="w-8 h-8" />,
    description: 'Generate engaging captions with hashtags',
    color: 'from-blue-500 to-cyan-500'
  },
  { 
    id: 'poster' as ContentType, 
    label: 'Poster Only', 
    icon: <Image className="w-8 h-8" />,
    description: 'Create stunning visual content',
    color: 'from-purple-500 to-pink-500'
  },
  { 
    id: 'both' as ContentType, 
    label: 'Caption + Poster', 
    icon: <Layers className="w-8 h-8" />,
    description: 'Complete campaign with both visuals and text',
    color: 'from-primary to-secondary',
    recommended: true
  },
];

export const StudioContentTypeSelector = ({ contentType, onChange, onNext, onBack }: StudioContentTypeSelectorProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <WorkspaceCard padding="lg">
        <WorkspaceSection 
          title="What to Generate?" 
          description="Choose the type of content you want to create"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {contentTypes.map((type) => (
              <motion.button
                key={type.id}
                type="button"
                onClick={() => onChange(type.id)}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={`
                  p-6 rounded-xl border-2 transition-all text-left relative overflow-hidden
                  ${contentType === type.id 
                    ? 'border-primary bg-primary/10' 
                    : 'border-border bg-card hover:border-primary/50'
                  }
                `}
              >
                {type.recommended && (
                  <div className="absolute top-2 right-2 px-2 py-1 bg-primary text-white text-xs rounded-full font-medium">
                    Recommended
                  </div>
                )}
                <div className={`absolute inset-0 bg-gradient-to-br ${type.color} opacity-5`} />
                <div className="relative z-10">
                  <div className={`text-primary mb-3 ${contentType === type.id ? '' : 'text-text-muted'}`}>
                    {type.icon}
                  </div>
                  <div className="text-title font-semibold text-text-primary mb-2">{type.label}</div>
                  <div className="text-small text-text-secondary">{type.description}</div>
                </div>
              </motion.button>
            ))}
          </div>
        </WorkspaceSection>

        <WorkspaceDivider />

        <div className="flex justify-between">
          <Button
            onClick={onBack}
            variant="outline"
            size="lg"
            className="gap-2"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </Button>
          <Button
            onClick={onNext}
            variant="primary"
            size="lg"
            className="gap-2"
          >
            Continue
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </WorkspaceCard>
    </motion.div>
  );
};
