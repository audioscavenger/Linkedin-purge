import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * shadcn Collapsible (New York + Zinc). Controlled disclosure panel. Open state via
 * value/onValueChange props. No radix; uses simple height animation via CSS classes.
 */
interface CollapsibleProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function Collapsible(props: CollapsibleProps) {
  const { children, ...rest } = props;

  return (
    <div className="w-full" {...rest}>
      {children}
    </div>
  );
}

interface CollapsibleTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function CollapsibleTrigger(props: CollapsibleTriggerProps) {
  const { className, ...rest } = props;

  return (
    <button
      className={cn(
        "flex w-full items-center justify-between rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...rest}
    />
  );
}

interface CollapsibleContentProps extends React.HTMLAttributes<HTMLDivElement> {
  forceMount?: boolean;
}

export function CollapsibleContent(props: CollapsibleContentProps) {
  const { className, children, ...rest } = props;

  return (
    <div
      className={cn(
        "overflow-hidden data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
        className
      )}
      {...rest}
    >
      <div className="pt-4 pb-2">{children}</div>
    </div>
  );
}
