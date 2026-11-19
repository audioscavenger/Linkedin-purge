import * as React from "react";

/**
 * shadcn AppShell (New York + Zinc). The single layout shell shared by all views:
 * a top header, a left sidebar, and a scrollable content region. Pages compose their
 * own toolbar and tables inside the content slot.
 */
export interface AppShellProps {
  header: React.ReactNode;
  sidebar: React.ReactNode;
  children: React.ReactNode;
}

export function AppShell({ header, sidebar, children }: AppShellProps) {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background text-foreground">
      {header}
      <div className="flex flex-1 min-h-0 gap-4 overflow-hidden p-4">
        {sidebar}
        <main className="flex flex-1 min-h-0 flex-col overflow-hidden rounded-lg border border-border bg-card">
          {children}
        </main>
      </div>
    </div>
  );
}
