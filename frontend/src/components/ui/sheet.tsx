import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * shadcn Sheet (drawer overlay). SheetContent renders absolutely positioned over a
 * SheetOverlay; open/close state lives with the caller. No external dialog deps.
 */
interface SheetProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
}

export function Sheet(props: SheetProps) {
  const { children, ...rest } = props;

  return (
    <div className="fixed inset-0 z-50 flex flex-col" {...rest}>
      <SheetOverlay />
      <SheetContent>{children}</SheetContent>
    </div>
  );
}

export function SheetOverlay(props: React.HTMLAttributes<HTMLDivElement>) {
  const { className, ...rest } = props;

  return (
    <div
      className={cn(
        "inset-0 z-50 bg-background/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in",
        className
      )}
      {...rest}
    />
  );
}

export function SheetContent(props: React.HTMLAttributes<HTMLDivElement>) {
  const { className, children, ...rest } = props;

  return (
    <div
      className={cn(
        "z-50 w-full h-full border bg-background text-foreground shadow-lg flex flex-col",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
