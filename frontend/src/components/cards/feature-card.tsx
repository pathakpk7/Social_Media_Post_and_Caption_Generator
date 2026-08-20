import * as React from 'react';
import { cn } from '@/utils/cn';

export interface FeatureCardProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
}

const FeatureCard = React.forwardRef<HTMLDivElement, FeatureCardProps>(
  ({ className, icon, title, description, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'group relative bg-card rounded-xl border border-border p-6 transition-all duration-300 hover:shadow-card-hover hover:border-primary/30',
          className
        )}
        {...props}
      >
        {icon && (
          <div className="mb-4 text-primary group-hover:scale-110 transition-transform duration-300">
            {icon}
          </div>
        )}
        {title && (
          <h3 className="text-title font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
        )}
        {description && (
          <p className="text-body text-text-secondary">{description}</p>
        )}
        {children}
      </div>
    );
  }
);

FeatureCard.displayName = 'FeatureCard';

export { FeatureCard };
