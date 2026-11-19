import * as React from "react";
import { Button } from "@/components/ui/button";

/**
 * ScanButton (New York + Zinc). Scan trigger for one tab. While scanning the
 * button shows a spinner + label and accepts a cancel click (toggle-to-cancel on
 * the same button). The fixed width accounts for the longest label + spinner
 * without resizing the toolbar.
 */
export interface ScanButtonProps {
  type: "comments" | "reactions";
  scanning: boolean;
  onScan: (type: "comments" | "reactions") => void;
  onCancel: (type: "comments" | "reactions") => void;
}

export function ScanButton({
  type,
  scanning,
  onScan,
  onCancel,
}: ScanButtonProps) {
  return (
    <Button
      type="button"
      className="w-[175px]"
      onClick={() => (scanning ? onCancel(type) : onScan(type))}
    >
      {scanning ? (
        <span className="flex items-center justify-center">
          <span className="mr-2 inline-block h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent" />
          Scanning {type === "comments" ? "Comments" : "Reactions"}
        </span>
      ) : (
        <>Scan {type === "comments" ? "Comments" : "Reactions"}</>
      )}
    </Button>
  );
}
