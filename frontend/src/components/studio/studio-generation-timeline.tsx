import { motion } from 'framer-motion';
import { WorkspaceCard } from '@/components/workspace/workspace-card';
import { cn } from '@/utils/cn';

interface GenerationStage {
  id: string;
  label: string;
  icon: string;
}

interface StudioGenerationTimelineProps {
  stages: GenerationStage[];
  currentStage: number;
  isComplete: boolean;
}

export const StudioGenerationTimeline = ({ stages, currentStage, isComplete }: StudioGenerationTimelineProps) => {
  return (
    <WorkspaceCard padding="lg">
      <div className="space-y-6">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-6xl mb-4"
          >
            {isComplete ? '✨' : '🎨'}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-title font-semibold text-text-primary"
          >
            {isComplete ? 'Campaign Generated!' : 'Creating Your Campaign'}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-small text-text-muted mt-2"
          >
            {isComplete ? 'Your content is ready to review' : 'AI is working its magic...'}
          </motion.p>
        </div>

        <div className="space-y-3">
          {stages.map((stage, index) => {
            const isActive = index === currentStage;
            const isPast = index < currentStage;
            const isFuture = index > currentStage;

            return (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  'flex items-center gap-4 p-4 rounded-xl transition-all',
                  isActive && 'bg-primary/10 border-2 border-primary',
                  isPast && 'bg-success/10 border-2 border-success',
                  isFuture && 'bg-card border-2 border-border opacity-50'
                )}
              >
                <motion.div
                  className={cn(
                    'w-12 h-12 rounded-full flex items-center justify-center text-2xl',
                    isActive && 'bg-primary text-white shadow-glow',
                    isPast && 'bg-success text-white',
                    isFuture && 'bg-card text-text-muted'
                  )}
                  animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  {isPast ? '✓' : stage.icon}
                </motion.div>
                
                <div className="flex-1">
                  <div className={cn(
                    'text-small font-medium',
                    isActive ? 'text-primary' : isPast ? 'text-success' : 'text-text-muted'
                  )}>
                    {stage.label}
                  </div>
                </div>

                {isActive && (
                  <motion.div
                    className="flex gap-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-2 h-2 rounded-full bg-primary"
                        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 0.8, delay: i * 0.2, repeat: Infinity }}
                      />
                    ))}
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </WorkspaceCard>
  );
};
