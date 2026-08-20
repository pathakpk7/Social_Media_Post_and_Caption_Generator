import * as React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import { Check } from 'lucide-react';

type GenerationStep = 'idea' | 'platform' | 'content' | 'generation' | 'results';

interface StudioStepperProps {
  currentStep: GenerationStep;
  onStepChange: (step: GenerationStep) => void;
}

const steps = [
  { id: 'idea' as GenerationStep, label: 'Idea', icon: '💡' },
  { id: 'platform' as GenerationStep, label: 'Platform', icon: '📱' },
  { id: 'content' as GenerationStep, label: 'Generation', icon: '⚙️' },
  { id: 'generation' as GenerationStep, label: 'Processing', icon: '🔄' },
  { id: 'results' as GenerationStep, label: 'Results', icon: '✨' },
];

export const StudioStepper = ({ currentStep, onStepChange }: StudioStepperProps) => {
  const currentIndex = steps.findIndex(step => step.id === currentStep);

  return (
    <div className="flex items-center justify-between">
      {steps.map((step, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;
        const isClickable = index <= currentIndex || (currentStep === 'results' && index <= currentIndex);

        return (
          <React.Fragment key={step.id}>
            <motion.button
              onClick={() => isClickable && onStepChange(step.id)}
              disabled={!isClickable}
              whileHover={isClickable ? { scale: 1.05 } : {}}
              whileTap={isClickable ? { scale: 0.95 } : {}}
              className={cn(
                'flex flex-col items-center gap-2 relative z-10',
                !isClickable && 'opacity-50 cursor-not-allowed'
              )}
            >
              <motion.div
                className={cn(
                  'w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-all',
                  isCompleted && 'bg-success text-white',
                  isCurrent && 'bg-primary text-white shadow-glow',
                  !isCompleted && !isCurrent && 'bg-card border-2 border-border text-text-muted'
                )}
                animate={{
                  scale: isCurrent ? 1.1 : 1,
                }}
                transition={{ duration: 0.3 }}
              >
                {isCompleted ? <Check className="w-6 h-6" /> : step.icon}
              </motion.div>
              
              <motion.span
                className={cn(
                  'text-small font-medium',
                  isCurrent ? 'text-primary' : 'text-text-muted'
                )}
                animate={{
                  opacity: isCurrent ? 1 : 0.7,
                }}
              >
                {step.label}
              </motion.span>
            </motion.button>

            {index < steps.length - 1 && (
              <motion.div
                className={cn(
                  'flex-1 h-0.5 mx-2',
                  isCompleted ? 'bg-success' : 'bg-border'
                )}
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
