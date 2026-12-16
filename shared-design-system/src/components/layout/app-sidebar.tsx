import * as React from "react";
import { cn } from "@/utils/cn";
import { ScrollArea } from "../ui/scroll-area";
import { Separator } from "../ui/separator";

interface SidebarNavItem {
  title: string;
  href: string;
  icon?: React.ReactNode;
  isActive?: boolean;
  badge?: React.ReactNode;
}

interface SidebarNavGroup {
  label?: string;
  items: SidebarNavItem[];
}

interface AppSidebarProps {
  className?: string;
  groups: SidebarNavGroup[];
  header?: React.ReactNode;
  footer?: React.ReactNode;
  onNavigate?: (href: string) => void;
}

function AppSidebar({
  className,
  groups,
  header,
  footer,
  onNavigate,
}: AppSidebarProps) {
  return (
    <aside
      className={cn(
        "bg-sidebar text-sidebar-foreground flex h-full w-64 flex-col border-r",
        className
      )}
    >
      {header && (
        <>
          <div className="flex h-14 items-center px-4">{header}</div>
          <Separator />
        </>
      )}
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="flex flex-col gap-6">
          {groups.map((group, groupIndex) => (
            <div key={groupIndex} className="flex flex-col gap-1">
              {group.label && (
                <span className="text-muted-foreground px-3 text-xs font-medium uppercase tracking-wider">
                  {group.label}
                </span>
              )}
              {group.items.map((item) => (
                <button
                  key={item.href}
                  onClick={() => onNavigate?.(item.href)}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    item.isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  {item.icon && (
                    <span className="[&_svg]:size-4">{item.icon}</span>
                  )}
                  <span className="flex-1 truncate">{item.title}</span>
                  {item.badge}
                </button>
              ))}
            </div>
          ))}
        </nav>
      </ScrollArea>
      {footer && (
        <>
          <Separator />
          <div className="p-4">{footer}</div>
        </>
      )}
    </aside>
  );
}

export { AppSidebar };
export type { AppSidebarProps, SidebarNavGroup, SidebarNavItem };
