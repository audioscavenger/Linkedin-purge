import * as React from "react";

export interface SidebarProps {
  activeTab: "comments" | "reactions";
  onTabChange: (tab: "comments" | "reactions") => void;
  commentsCount: number;
  reactionsCount: number;
}

export function Sidebar({
  activeTab,
  onTabChange,
  commentsCount,
  reactionsCount,
}: SidebarProps) {
  const handleClick = (tab: "comments" | "reactions") => {
    onTabChange(tab);
  };

  return (
    <nav
      className="w-[200px] bg-card border border-border rounded p-2 flex flex-col gap-1"
      role="navigation"
      aria-label="Main navigation"
    >
      <button
        className={`w-full text-left text-sm font-medium px-3 py-2 rounded border transition-colors ${activeTab === "comments" ? "bg-primary text-primary-foreground" : "bg-transparent hover:bg-accent"}`}
        onClick={() => handleClick("comments")}
      >
        Comments ({commentsCount})
      </button>
      <button
        className={`w-full text-left text-sm font-medium px-3 py-2 rounded border transition-colors ${activeTab === "reactions" ? "bg-primary text-primary-foreground" : "bg-transparent hover:bg-accent"}`}
        onClick={() => handleClick("reactions")}
      >
        Reactions ({reactionsCount})
      </button>
    </nav>
  );
}
