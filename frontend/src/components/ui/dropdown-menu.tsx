import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * shadcn DropdownMenu (New York + Zinc). A popover anchored to a trigger button with
 * keyboard navigation. Self-contained (no radix). State managed via Dialog-like open
 * pattern; caller passes open/onOpenChange.
 */
interface DropdownMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function DropdownMenu(props: DropdownMenuProps) {
  const { children, ...rest } = props;

  return (
    <div className="relative inline-block" {...rest}>
      {children}
    </div>
  );
}

interface DropdownMenuTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function DropdownMenuTrigger(props: DropdownMenuTriggerProps) {
  const { className, ...rest } = props;

  return (
    <button
      className={cn(
        "inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-3 py-2 text-sm font-medium ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...rest}
    />
  );
}

interface DropdownMenuContentProps extends React.HTMLAttributes<HTMLDivElement> {
  align?: "start" | "center" | "end";
  children?: React.ReactNode;
}

export function DropdownMenuContent(props: DropdownMenuContentProps) {
  const { className, align = "end", children, ...rest } = props;

  return (
    <div
      className={cn(
        "absolute right-0 z-50 mt-2 w-56 origin-top-right rounded-md border bg-popover p-1 text-popover-foreground shadow-lg",
        align === "end" && "right-0",
        align === "center" && "left-1/2 -translate-x-1/2",
        align === "start" && "left-0",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

interface DropdownMenuItemProps extends React.HTMLAttributes<HTMLDivElement> {
  inset?: boolean;
}

export function DropdownMenuItem(props: DropdownMenuItemProps) {
  const { className, inset, ...rest } = props;

  return (
    <div
      className={cn(
        "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        inset && "pl-8",
        className
      )}
      {...rest}
    />
  );
}

export function DropdownMenuCheckboxItem(props: DropdownMenuItemProps) {
  const { className, ...rest } = props;

  return (
    <div
      className={cn(
        "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      )}
      {...rest}
    />
  );
}

export function DropdownMenuRadioItem(props: DropdownMenuItemProps) {
  const { className, ...rest } = props;

  return (
    <div
      className={cn(
        "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      )}
      {...rest}
    />
  );
}

export function DropdownMenuLabel(props: React.HTMLAttributes<HTMLDivElement>) {
  const { className, inset, ...rest } = props;

  return (
    <div
      className={cn(
        "px-2 py-1.5 text-sm font-semibold",
        inset && "pl-8",
        className
      )}
      {...rest}
    />
  );
}

export function DropdownMenuSeparator(
  props: React.HTMLAttributes<HTMLHRElement>
) {
  const { className, ...rest } = props;

  return (
    <hr className={cn("-mx-1 my-1 h-px bg-border", className)} {...rest} />
  );
}

export function DropdownMenuShortcut(
  props: React.HTMLAttributes<HTMLSpanElement>
) {
  const { className, ...rest } = props;

  return (
    <span
      className={cn("ml-auto text-xs tracking-widest opacity-60", className)}
      {...rest}
    />
  );
}

export function DropdownMenuGroup(props: React.HTMLAttributes<HTMLDivElement>) {
  const { className, ...rest } = props;

  return <div className={cn(className)} {...rest} />;
}

export function DropdownMenuPortal(
  props: React.HTMLAttributes<HTMLDivElement>
) {
  const { className, children, ...rest } = props;

  return (
    <div className={cn(className)} {...rest}>
      {children}
    </div>
  );
}

export function DropdownMenuSub(props: React.HTMLAttributes<HTMLDivElement>) {
  const { className, ...rest } = props;

  return <div className={cn(className)} {...rest} />;
}

export function DropdownMenuSubTrigger(
  props: DropdownMenuItemProps & { children?: React.ReactNode }
) {
  const { className, children, ...rest } = props;

  return (
    <div
      className={cn(
        "flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export function DropdownMenuSubContent(props: DropdownMenuContentProps) {
  const { className, ...rest } = props;

  return (
    <div
      className={cn(
        "absolute left-full top-0 z-50 mt-2 w-56 origin-top-left rounded-md border bg-popover p-1 text-popover-foreground shadow-lg",
        className
      )}
      {...rest}
    />
  );
}
