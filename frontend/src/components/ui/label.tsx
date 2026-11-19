import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * shadcn Label (New York + Zinc). Accessible form label paired via htmlFor/id.
 */
interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}

export function Label(props: LabelProps) {
  const { className, htmlFor, children, ...rest } = props;

  return (
    <label
      htmlFor={htmlFor}
      className={cn(
        "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        className
      )}
      {...rest}
    >
      {children}
    </label>
  );
}
