import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * shadcn ScrollArea (New York + Zinc). Native scroll container with auto-hide scrollbar
 * styling. No external deps; uses CSS overflow-auto and custom scrollbar styles.
 */
interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

export function ScrollArea(props: ScrollAreaProps) {
  const { className, children, ...rest } = props;

  return (
    <div
      className={cn(
        "relative overflow-auto",
        "scrollbar-thin scrollbar-thumb-muted/30 scrollbar-track-transparent hover:scrollbar-thumb-muted/50",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export function ScrollBar(props: React.HTMLAttributes<HTMLDivElement>) {
  const { className, ...rest } = props;

  return <div className={cn("relative", className)} {...rest} />;
}
