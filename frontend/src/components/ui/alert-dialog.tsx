import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * shadcn AlertDialog (New York + Zinc). Confirmation modal with destructive action
 * button. Reuses Dialog primitives internally; no radix.
 */
interface AlertDialogProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
}

export function AlertDialog(props: AlertDialogProps) {
  const { children, ...rest } = props;

  return (
    <div className="fixed inset-0 z-50 flex flex-col" {...rest}>
      <AlertDialogOverlay />
      <AlertDialogContent>{children}</AlertDialogContent>
    </div>
  );
}

export function AlertDialogOverlay(
  props: React.HTMLAttributes<HTMLDivElement>
) {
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

export function AlertDialogContent(
  props: React.HTMLAttributes<HTMLDivElement>
) {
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

export function AlertDialogHeader(props: React.HTMLAttributes<HTMLDivElement>) {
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

export function AlertDialogTitle(
  props: React.HTMLAttributes<HTMLHeadingElement>
) {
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

export function AlertDialogDescription(
  props: React.HTMLAttributes<HTMLParagraphElement>
) {
  const { className, children, ...rest } = props;

  return (
    <p className={cn("text-sm text-muted-foreground", className)} {...rest}>
      {children}
    </p>
  );
}

export function AlertDialogFooter(props: React.HTMLAttributes<HTMLDivElement>) {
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

interface AlertDialogActionProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function AlertDialogAction(props: AlertDialogActionProps) {
  const { className, ...rest } = props;

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground text-sm font-medium transition-colors hover:bg-primary/90 h-10 px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...rest}
    />
  );
}

interface AlertDialogCancelProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function AlertDialogCancel(props: AlertDialogCancelProps) {
  const { className, ...rest } = props;

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-md border border-input bg-background text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...rest}
    />
  );
}
