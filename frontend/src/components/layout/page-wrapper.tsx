import * as React from 'react';
import { cn } from '@/utils/cn';

export interface PageWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'full' | 'narrow';
}

const PageWrapper = React.forwardRef<HTMLDivElement, PageWrapperProps>(
  ({ className, variant = 'default', children, ...props }, ref) => {
    const variantClasses = {
      default: 'min-h-screen bg-background',
      full: 'min-h-screen bg-background',
      narrow: 'min-h-screen bg-background max-w-4xl mx-auto',
    };

    return (
      <div
        ref={ref}
        className={cn(variantClasses[variant], className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

PageWrapper.displayName = 'PageWrapper';

export { PageWrapper };
