import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

const platformLimits: Record<string, number> = {
  instagram: 2200,
  'instagram-caption': 2200,
  'instagram-bio': 150,
  linkedin: 3000,
  facebook: 63206,
  twitter: 280,
  threads: 500,
  pinterest: 500,
  youtube: 5000,
};

interface CharacterCounterProps {
  text: string;
  platform: string;
  showWarning?: boolean;
}

export const CharacterCounter = ({ text, platform, showWarning = true }: CharacterCounterProps) => {
  const limit = platformLimits[platform] || 2200;
  const count = text.length;
  const percentage = (count / limit) * 100;

  const getWarningLevel = () => {
    if (percentage >= 100) return 'danger';
    if (percentage >= 90) return 'warning';
    if (percentage >= 75) return 'info';
    return 'success';
  };

  const warningLevel = getWarningLevel();

  const warningColors = {
    success: 'bg-success',
    warning: 'bg-warning',
    danger: 'bg-danger',
    info: 'bg-primary',
  };

  const textColors = {
    success: 'text-success',
    warning: 'text-warning',
    danger: 'text-danger',
    info: 'text-primary',
  };

  return (
    <div className="flex items-center gap-3">
      {/* Progress Bar */}
      <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(percentage, 100)}%` }}
          transition={{ duration: 0.3 }}
          className={cn('h-full rounded-full', warningColors[warningLevel])}
        />
      </div>

      {/* Count Display */}
      <div className={cn('text-small font-medium tabular-nums', textColors[warningLevel])}>
        {count}/{limit}
      </div>

      {/* Warning Icon */}
      {showWarning && warningLevel === 'danger' && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-danger"
        >
          ⚠️
        </motion.div>
      )}
    </div>
  );
};
