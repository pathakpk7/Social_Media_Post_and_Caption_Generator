import * as React from "react";
import { cn } from "@/utils/cn";

export interface WorkspaceCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
  hover?: boolean;
}

const paddingClasses = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export const WorkspaceCard = React.forwardRef<HTMLDivElement, WorkspaceCardProps>(
  ({ children, className, padding = "md", hover = true, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-3xl border border-border bg-card/70 backdrop-blur-xl shadow-xl transition-all duration-300",
          hover && "hover:shadow-card-hover hover:border-primary/30 hover:scale-[1.01]",
          paddingClasses[padding],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

WorkspaceCard.displayName = "WorkspaceCard";

export default WorkspaceCard;