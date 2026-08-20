import * as React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

const loadingMessages = [
  'Thinking...',
  'Generating Caption...',
  'Creating Hashtags...',
  'Almost Ready...',
];

export const CaptionLoadingSkeleton = () => {
  const [messageIndex, setMessageIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex(prev => (prev + 1) % loadingMessages.length);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="p-6 rounded-xl bg-card border border-border"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
          <motion.p
            key={messageIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-small text-text-primary font-medium"
          >
            {loadingMessages[messageIndex]}
          </motion.p>
        </div>

        {/* Skeleton lines */}
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                'h-4 bg-gradient-to-r from-primary/20 via-primary/30 to-primary/20 rounded',
                'animate-pulse',
                i === 1 ? 'w-3/4' : i === 2 ? 'w-full' : i === 3 ? 'w-5/6' : i === 4 ? 'w-2/3' : 'w-1/2'
              )}
            />
          ))}
        </div>

        {/* Hashtag skeleton */}
        <div className="flex gap-2 mt-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="w-16 h-6 bg-primary/20 rounded animate-pulse"
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
};
