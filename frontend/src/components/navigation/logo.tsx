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
    const [useFallback, setUseFallback] = React.useState(false);

    const sizeClasses = {
      sm: 'w-7 h-7',
      md: 'w-9 h-9',
      lg: 'w-11 h-11',
    };

    const textSizes = {
      sm: 'text-small',
      md: 'text-body font-bold',
      lg: 'text-title font-bold',
    };

    return (
      <div ref={ref} className={cn('flex items-center gap-2.5', className)}>
        <div className={cn(
          'relative flex items-center justify-center rounded-full overflow-hidden flex-shrink-0',
          sizeClasses[size]
        )}>
          {!useFallback ? (
            <img
              src="/favicon.ico"
              alt="AI Social Studio Logo"
              className="w-full h-full object-contain rounded-full relative z-10 shadow-sm"
              onError={() => setUseFallback(true)}
            />
          ) : (
            <div className="w-full h-full rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center p-1.5 shadow-glow">
              <Sparkles className="text-white relative z-10 w-full h-full" strokeWidth={2.5} />
            </div>
          )}
        </div>
        {showText && (
          <span className={cn('font-semibold text-text-primary tracking-tight', textSizes[size])}>
            AI Social Studio
          </span>
        )}
      </div>
    );
  }
);

Logo.displayName = 'Logo';

export { Logo };
