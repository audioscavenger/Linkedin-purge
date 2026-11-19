import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * shadcn Select (New York + Zinc). Renders a native <select> with option list; value
 * and onChange are controlled through rest props.
 */
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {}

export function Select(props: SelectProps) {
  const { className, ...rest } = props;

  return (
    <select
      className={cn(
        "flex h-10 w-full select-none rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...rest}
    />
  );
}

export function SelectGroup(props: React.HTMLAttributes<HTMLOptGroupElement>) {
  const { className, ...rest } = props;

  return <optgroup className={cn(className)} {...rest} />;
}

export function SelectLabel(props: React.HTMLAttributes<HTMLOptGroupElement>) {
  const { className, ...rest } = props;

  return (
    <optgroup
      className={cn("text-xs font-bold text-muted-foreground", className)}
      {...rest}
    />
  );
}

export function SelectValue(props: React.HTMLAttributes<HTMLOptionElement>) {
  const { className, ...rest } = props;

  return <option className={cn(className)} {...rest} />;
}

export function SelectItem(
  props: React.OptionHTMLAttributes<HTMLOptionElement>
) {
  const { className, ...rest } = props;

  return <option className={cn(className)} {...rest} />;
}

export function SelectSeparator(props: React.HTMLAttributes<HTMLHRElement>) {
  const { className, ...rest } = props;

  return <hr className={cn("-mx-1 h-px bg-border", className)} {...rest} />;
}

export function SelectTrigger(props: SelectProps) {
  const { className, ...rest } = props;

  return (
    <select
      className={cn(
        "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...rest}
    />
  );
}

export function SelectContent(props: React.HTMLAttributes<HTMLDivElement>) {
  const { className, children, ...rest } = props;

  return (
    <div className={cn(className)} {...rest}>
      {children}
    </div>
  );
}
