import * as React from "react";
import { cn } from "@/lib/utils";

export interface TopHeaderProps extends React.HTMLAttributes<HTMLElement> {}

export function TopHeader({ children, className, ...rest }: TopHeaderProps) {
  return (
    <header
      className={cn(
        "bg-card border border-border px-4 py-3 flex items-center justify-between",
        className
      )}
      {...rest}
    >
      <h1 className={cn("text-lg font-semibold", className)}>{children}</h1>
      <div className="flex gap-1">
        <button className={cn("btn danger", className)}>Shutdown App</button>
      </div>
    </header>
  );
}
