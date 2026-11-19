import * as React from "react";

/**
 * PageContainer (New York + Zinc). Main content area: toolbar + tables + log drawer.
 * Flex layout that fills remaining height between header/toolbar and log drawer.
 */
export interface PageContainerProps {
  children: React.ReactNode;
}

export function PageContainer({ children }: PageContainerProps) {
  return (
    <div className="flex-1 flex flex-col min-h-0 p-4 border-t border-border">
      {children}
    </div>
  );
}
