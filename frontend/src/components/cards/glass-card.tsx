import * as React from 'react';
import { cn } from '@/utils/cn';

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'gradient' | 'bordered';
  glow?: boolean;
}

const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, variant = 'default', glow = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'relative rounded-xl backdrop-blur-glass transition-all duration-300',
          {
            'bg-card/80 shadow-glass': variant === 'default',
            'bg-gradient-to-br from-primary/20 to-secondary/20 shadow-glow': variant === 'gradient',
            'bg-card/80 border-2 border-border': variant === 'bordered',
            'hover:shadow-glow-lg': glow,
          },
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

GlassCard.displayName = 'GlassCard';

export { GlassCard };
