import * as React from "react";
import { cn } from "@/utils/cn";

interface PageContainerProps {
  className?: string;
  children: React.ReactNode;
  title?: string;
  description?: string;
  actions?: React.ReactNode;
}

function PageContainer({
  className,
  children,
  title,
  description,
  actions,
}: PageContainerProps) {
  return (
    <div className={cn("space-y-6 p-6", className)}>
      {(title || description || actions) && (
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            {title && <h2 className="text-2xl font-bold tracking-tight">{title}</h2>}
            {description && (
              <p className="text-muted-foreground text-sm">{description}</p>
            )}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      {children}
    </div>
  );
}

export { PageContainer };
export type { PageContainerProps };
