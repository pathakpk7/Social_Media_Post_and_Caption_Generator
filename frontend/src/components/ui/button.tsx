import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-gradient-to-r from-primary to-primary-600 text-white shadow-glow hover:shadow-glow-lg hover:scale-[1.02] active:scale-[0.98]',
        secondary:
          'bg-gradient-to-r from-secondary to-secondary-600 text-background shadow-glow hover:shadow-glow-lg hover:scale-[1.02] active:scale-[0.98]',
        ghost:
          'text-text-primary hover:bg-card hover:text-white transition-colors',
        outline:
          'border-2 border-primary text-primary hover:bg-primary hover:text-white transition-colors',
        danger:
          'bg-gradient-to-r from-danger to-danger-600 text-white shadow-glow hover:shadow-glow-lg hover:scale-[1.02] active:scale-[0.98]',
        success:
          'bg-gradient-to-r from-success to-success-600 text-white shadow-glow hover:shadow-glow-lg hover:scale-[1.02] active:scale-[0.98]',
      },
      size: {
        sm: 'h-9 px-3 text-small',
        DEFAULT: 'h-11 px-5 text-body',
        lg: 'h-14 px-8 text-title',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'DEFAULT',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, loading = false, disabled, children, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </Comp>
    );
  }
);

Button.displayName = 'Button';

export { Button, buttonVariants };
