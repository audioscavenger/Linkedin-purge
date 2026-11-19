import * as React from "react";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChevronUp, ChevronDown } from "lucide-react";

/**
 * ActivityLog (New York + Zinc). Collapsible log drawer with timestamped SSE
 * progress messages. Heartbeat "purge stream alive" noise is filtered by the
 * useSSE hook before it reaches this component.
 */
export interface ActivityLogProps {
  messages: string[];
}

export function ActivityLog({ messages }: ActivityLogProps) {
  const [open, setOpen] = React.useState(true);

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="border-t border-border bg-card"
    >
      <CollapsibleTrigger className="w-full justify-between px-4 py-2 text-sm font-semibold">
        <span>Activity Log & SSE Progress Stream</span>
        <span className="flex items-center gap-1 text-muted-foreground">
          {open ? (
            <>
              <ChevronUp className="h-4 w-4" /> Collapse
            </>
          ) : (
            <>
              <ChevronDown className="h-4 w-4" /> Expand
            </>
          )}
        </span>
      </CollapsibleTrigger>
      {open && (
        <CollapsibleContent className="border-t border-border">
          <ScrollArea className="max-h-32 overflow-y-auto p-2 font-mono text-xs text-muted-foreground whitespace-pre-wrap">
            {messages.length === 0
              ? "Connecting to SSE stream at /api/purge/stream..."
              : messages.join("\n")}
          </ScrollArea>
        </CollapsibleContent>
      )}
    </Collapsible>
  );
}
