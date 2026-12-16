import { Loader2Icon } from "lucide-react";
import { cn } from "@/utils/cn";

interface PageLoaderProps {
  className?: string;
  message?: string;
}

function PageLoader({ className, message = "Loading..." }: PageLoaderProps) {
  return (
    <div
      className={cn(
        "flex min-h-[400px] flex-col items-center justify-center gap-3",
        className
      )}
    >
      <Loader2Icon className="text-muted-foreground size-8 animate-spin" />
      <p className="text-muted-foreground text-sm">{message}</p>
    </div>
  );
}

export { PageLoader };
export type { PageLoaderProps };
