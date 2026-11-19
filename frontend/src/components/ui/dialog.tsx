import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * shadcn Dialog primitives (New York + Zinc). DialogOverlay + DialogContent render a
 * centred modal panel; open state controlled by caller. Self-contained (no radix).
 */
interface DialogProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
}

export function Dialog(props: DialogProps) {
  const { children, ...rest } = props;

  return (
    <div className="fixed inset-0 z-50 flex flex-col" {...rest}>
      <DialogOverlay />
      <DialogContent>{children}</DialogContent>
    </div>
  );
}

export function DialogOverlay(props: React.HTMLAttributes<HTMLDivElement>) {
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

export function DialogContent(props: React.HTMLAttributes<HTMLDivElement>) {
  const { className, children, ...rest } = props;

  return (
    <div
      className={cn(
        "z-50 grid w-full max-w-lg gap-4 border bg-background p-6 text-foreground shadow-lg rounded-xl",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export function DialogHeader(props: React.HTMLAttributes<HTMLDivElement>) {
  const { className, ...rest } = props;

  return (
    <div
      className={cn(
        "flex flex-col space-y-2 text-center sm:text-left",
        className
      )}
      {...rest}
    />
  );
}

export function DialogTitle(props: React.HTMLAttributes<HTMLHeadingElement>) {
  const { className, children, ...rest } = props;

  return (
    <h2
      className={cn("text-2xl font-semibold tracking-tight", className)}
      {...rest}
    >
      {children}
    </h2>
  );
}

export function DialogDescription(
  props: React.HTMLAttributes<HTMLParagraphElement>
) {
  const { className, ...rest } = props;

  return (
    <p className={cn("text-sm text-muted-foreground", className)} {...rest}>
      {children}
    </p>
  );
}

export function DialogFooter(props: React.HTMLAttributes<HTMLDivElement>) {
  const { className, ...rest } = props;

  return (
    <div
      className={cn(
        "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
        className
      )}
      {...rest}
    />
  );
}

export function DialogClose(
  props: React.ButtonHTMLAttributes<HTMLButtonElement>
) {
  const { className, ...rest } = props;

  return (
    <button
      className={cn(
        "absolute right-2 top-2 rounded-sm p-1 text-muted-foreground transition-colors hover:text-muted-foreground/80 focus:ring-2 focus:ring-ring focus:ring-offset-2",
        className
      )}
      {...rest}
    />
  );
}
