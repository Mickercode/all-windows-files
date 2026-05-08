import { cn } from "@/lib/utils";

export interface LoadingSkeletonProps {
  className?: string;
  /** Render multiple stacked skeleton lines. Default 1. */
  lines?: number;
}

export function LoadingSkeleton({
  className,
  lines = 1,
}: LoadingSkeletonProps) {
  if (lines <= 1) {
    return (
      <div
        className={cn("animate-pulse rounded bg-neutral-200", className)}
        aria-hidden
      />
    );
  }
  return (
    <div className="flex flex-col gap-2" aria-hidden>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={cn("animate-pulse rounded bg-neutral-200 h-3", className)}
          style={{ width: `${100 - i * 8}%` }}
        />
      ))}
    </div>
  );
}
