import { motion } from 'framer-motion';
import { WorkspaceCard } from '@/components/workspace/workspace-card';
import { WorkspaceSection, WorkspaceDivider } from '@/components/workspace/workspace-section';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface StudioPlatformSelectorProps {
  platform: string;
  onChange: (platform: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const platforms = [
  { id: 'instagram', label: 'Instagram', icon: '📷', color: 'from-pink-500 to-purple-500' },
  { id: 'linkedin', label: 'LinkedIn', icon: '💼', color: 'from-blue-600 to-blue-800' },
  { id: 'facebook', label: 'Facebook', icon: '👥', color: 'from-blue-500 to-blue-700' },
  { id: 'threads', label: 'Threads', icon: '💬', color: 'from-gray-700 to-gray-900' },
  { id: 'pinterest', label: 'Pinterest', icon: '📌', color: 'from-red-500 to-red-700' },
  { id: 'x', label: 'X (Twitter)', icon: '✖️', color: 'from-gray-800 to-black' },
  { id: 'youtube', label: 'YouTube', icon: '▶️', color: 'from-red-600 to-red-800' },
];

export const StudioPlatformSelector = ({ platform, onChange, onNext, onBack }: StudioPlatformSelectorProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <WorkspaceCard padding="lg">
        <WorkspaceSection 
          title="Choose Platform" 
          description="Select where you'll publish your content"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {platforms.map((p) => (
              <motion.button
                key={p.id}
                type="button"
                onClick={() => onChange(p.id)}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`
                  p-6 rounded-xl border-2 transition-all text-left relative overflow-hidden
                  ${platform === p.id 
                    ? 'border-primary bg-primary/10' 
                    : 'border-border bg-card hover:border-primary/50'
                  }
                `}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${p.color} opacity-5`} />
                <div className="relative z-10">
                  <div className="text-3xl mb-2">{p.icon}</div>
                  <div className="text-small font-medium text-text-primary">{p.label}</div>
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
