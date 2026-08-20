import * as React from "react";
import { cn } from "@/utils/cn";

export interface WorkspaceSectionProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  description?: string;
  actions?: React.ReactNode;
  icon?: React.ReactNode;
}

export const WorkspaceSection = ({
  children,
  className,
  title,
  description,
  actions,
  icon,
}: WorkspaceSectionProps) => {
  return (
    <section className={cn("space-y-4", className)}>
      {(title || description || actions) && (
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 flex items-center gap-2">
            {icon && <div className="text-text-muted">{icon}</div>}
            <div>
              {title && (
                <h3 className="text-title font-semibold text-text-primary">
                  {title}
                </h3>
              )}

              {description && (
                <p className="mt-1 text-small text-text-secondary">
                  {description}
                </p>
              )}
            </div>
          </div>

          {actions && <div>{actions}</div>}
        </div>
      )}

      {children}
    </section>
  );
};

export const WorkspaceDivider = ({
  className,
}: {
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "my-6 h-px bg-border",
        className
      )}
    />
  );
};

export const WorkspaceTitle = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <h2
      className={cn(
        "text-title font-semibold text-text-primary",
        className
      )}
    >
      {children}
    </h2>
  );
};

export const WorkspaceActions = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "flex items-center gap-2",
        className
      )}
    >
      {children}
    </div>
  );
};