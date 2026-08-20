import * as React from 'react';
import { Sparkles } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

const Logo = React.forwardRef<HTMLDivElement, LogoProps>(
  ({ className, size = 'md', showText = true }, ref) => {
    const sizeClasses = {
      sm: 'w-6 h-6',
      md: 'w-8 h-8',
      lg: 'w-10 h-10',
    };

    const textSizes = {
      sm: 'text-small',
      md: 'text-body',
      lg: 'text-title',
    };

    return (
      <div ref={ref} className={cn('flex items-center gap-2', className)}>
        <div className={cn(
          'relative flex items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary shadow-glow',
          sizeClasses[size]
        )}>
          <Sparkles className="text-white" strokeWidth={2.5} />
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary to-secondary opacity-50 blur-md" />
        </div>
        {showText && (
          <span className={cn('font-semibold text-text-primary', textSizes[size])}>
            AI Social Studio
          </span>
        )}
      </div>
    );
  }
);

Logo.displayName = 'Logo';

export { Logo };
