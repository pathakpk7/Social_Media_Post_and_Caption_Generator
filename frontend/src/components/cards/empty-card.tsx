import * as React from 'react';
import { cn } from '@/utils/cn';

export interface EmptyCardProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  action?: React.ReactNode;
}

const EmptyCard = React.forwardRef<HTMLDivElement, EmptyCardProps>(
  ({ className, icon, title, description, action, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'flex flex-col items-center justify-center py-16 px-8 text-center',
          className
        )}
        {...props}
      >
        {icon && (
          <div className="mb-4 text-text-muted">
            {icon}
          </div>
        )}
        {title && (
          <h3 className="text-title font-semibold text-text-primary mb-2">
            {title}
          </h3>
        )}
        {description && (
          <p className="text-body text-text-secondary mb-6 max-w-md">
            {description}
          </p>
        )}
        {action}
        {children}
      </div>
    );
  }
);

EmptyCard.displayName = 'EmptyCard';

export { EmptyCard };
