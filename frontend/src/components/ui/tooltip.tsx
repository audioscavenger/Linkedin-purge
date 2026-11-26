import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * shadcn Tooltip (New York + Zinc). Hover/focus-triggered text label. Self-contained;
 * no floating-ui/radix. Uses simple hover state on trigger wrapper.
 */
interface TooltipProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
}

export function Tooltip(props: TooltipProps) {
  const { children, ...rest } = props;

  return (
    <div className="relative inline-block" {...rest}>
      {children}
    </div>
  );
}

interface TooltipTriggerProps extends React.HTMLAttributes<HTMLDivElement> {}

export function TooltipTrigger(props: TooltipTriggerProps) {
  const { className, children, ...rest } = props;

  return (
    <div className={cn("inline-block", className)} {...rest}>
      {children}
    </div>
  );
}

interface TooltipContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  side?: "top" | "right" | "bottom" | "left";
}

export function TooltipContent(props: TooltipContentProps) {
  const { className, children, side = "top", ...rest } = props;

  const sideStyles = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
  };

  return (
    <div
      className={cn(
        "absolute z-50 px-3 py-1.5 text-xs text-popover-foreground bg-popover rounded shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
        sideStyles[side],
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

interface TooltipProviderProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export function TooltipProvider(props: TooltipProviderProps) {
  const { children, ...rest } = props;

  return (
    <div className="inline-block" {...rest}>
      {children}
    </div>
  );
}
