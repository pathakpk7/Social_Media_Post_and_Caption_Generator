import { motion } from 'framer-motion';
import { WorkspaceCard } from '@/components/workspace/workspace-card';
import { WorkspaceSection, WorkspaceDivider } from '@/components/workspace/workspace-section';
import { Textarea } from '@/components/forms/textarea';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface StudioIdeaInputProps {
  idea: string;
  onChange: (idea: string) => void;
  onNext: () => void;
}

const templates = [
  { id: 'coffee', label: 'Coffee Shop Launch', idea: 'Opening a new artisan coffee shop in downtown with specialty blends and cozy atmosphere' },
  { id: 'portfolio', label: 'Portfolio Website', idea: 'Showcasing creative design work and digital projects for potential clients' },
  { id: 'startup', label: 'Tech Startup', idea: 'Launching an AI-powered productivity app for remote teams' },
  { id: 'fitness', label: 'Fitness Coach', idea: 'Online fitness coaching and personalized workout programs' },
  { id: 'travel', label: 'Travel Agency', idea: 'Adventure travel packages to exotic destinations with local experiences' },
  { id: 'restaurant', label: 'Restaurant Promotion', idea: 'New farm-to-table restaurant featuring seasonal local ingredients' },
  { id: 'fashion', label: 'Fashion Brand', idea: 'Sustainable clothing line with eco-friendly materials' },
  { id: 'education', label: 'Online Course', idea: 'Digital marketing masterclass for small business owners' },
];

export const StudioIdeaInput = ({ idea, onChange, onNext }: StudioIdeaInputProps) => {
  const handleTemplateClick = (templateIdea: string) => {
    onChange(templateIdea);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <WorkspaceCard padding="lg">
        <WorkspaceSection 
          title="Describe Your Idea" 
          description="Transform your concept into a complete social media campaign"
        >
          <Textarea
            value={idea}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Describe your product, event, brand, or campaign..."
            rows={6}
            className="text-lg"
          />
        </WorkspaceSection>

        <WorkspaceDivider />

        <WorkspaceSection title="Quick Templates" description="Click to get started faster">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {templates.map((template) => (
              <motion.button
                key={template.id}
                type="button"
                onClick={() => handleTemplateClick(template.idea)}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="p-4 rounded-xl bg-card border-2 border-border hover:border-primary hover:bg-primary/5 transition-all text-left"
              >
                <div className="text-2xl mb-2">✨</div>
                <div className="text-small font-medium text-text-primary">{template.label}</div>
              </motion.button>
            ))}
          </div>
        </WorkspaceSection>

        <WorkspaceDivider />

        <div className="flex justify-end">
          <Button
            onClick={onNext}
            disabled={!idea.trim()}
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
