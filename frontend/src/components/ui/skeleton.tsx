import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * shadcn Skeleton (New York + Zinc). Animated placeholder shimmer used while data
 * loads. No external deps beyond cn.
 */
interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export function Skeleton(props: SkeletonProps) {
  const { className, ...rest } = props;

  return (
    <div
      className={cn(
        "flex w-full items-center justify-center rounded-full text-muted-foreground animate-pulse",
        className
      )}
      {...rest}
    />
  );
}
