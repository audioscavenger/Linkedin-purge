import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * shadcn Separator (New York + Zinc). A thin dividing line with optional label.
 */
interface SeparatorProps extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: "horizontal" | "vertical";
  decorative?: boolean;
  className?: string;
}

export function Separator(props: SeparatorProps) {
  const {
    className,
    orientation = "horizontal",
    decorative = true,
    ...rest
  } = props;

  return (
    <hr
      className={cn(
        "shrink-0 border-t border-border",
        orientation === "vertical" ? "h-full w-[1px] border-t-0 border-l" : "",
        className
      )}
      aria-orientation={orientation}
      aria-hidden={decorative}
      {...rest}
    />
  );
}
