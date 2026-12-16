import * as React from "react";
import { cn } from "@/utils/cn";

interface AppLayoutProps {
  className?: string;
  sidebar?: React.ReactNode;
  header?: React.ReactNode;
  children: React.ReactNode;
}

function AppLayout({ className, sidebar, header, children }: AppLayoutProps) {
  return (
    <div className={cn("flex h-screen overflow-hidden", className)}>
      {sidebar}
      <div className="flex flex-1 flex-col overflow-hidden">
        {header}
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}

export { AppLayout };
export type { AppLayoutProps };
