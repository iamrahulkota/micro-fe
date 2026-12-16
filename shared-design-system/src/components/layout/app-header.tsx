import * as React from "react";
import { MoonIcon, SunIcon } from "lucide-react";
import { cn } from "@/utils/cn";
import { Button } from "../ui/button";
import { useTheme } from "@/providers/theme-provider";

interface AppHeaderProps {
  className?: string;
  title: string;
  logo?: React.ReactNode;
  actions?: React.ReactNode;
  showThemeToggle?: boolean;
}

function AppHeader({
  className,
  title,
  logo,
  actions,
  showThemeToggle = true,
}: AppHeaderProps) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <header
      className={cn(
        "bg-background/95 supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 flex h-14 items-center gap-4 border-b px-6 backdrop-blur",
        className
      )}
    >
      <div className="flex items-center gap-3">
        {logo}
        <h1 className="text-lg font-semibold">{title}</h1>
      </div>
      <div className="ml-auto flex items-center gap-2">
        {actions}
        {showThemeToggle && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
          >
            <SunIcon className="size-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
            <MoonIcon className="absolute size-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
            <span className="sr-only">Toggle theme</span>
          </Button>
        )}
      </div>
    </header>
  );
}

export { AppHeader };
export type { AppHeaderProps };
