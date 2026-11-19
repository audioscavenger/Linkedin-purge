import * as React from "react";

/**
 * ReactionIcon (New York + Zinc). Renders reaction-*.png icons for the six
 * glossary flavors (Like, Celebrate, Support, Love, Insightful, Funny). Falls
 * back to a text badge for any state outside the glossary.
 */
const GLOSSARY_REACTIONS = new Set([
  "like",
  "celebrate",
  "support",
  "love",
  "insightful",
  "funny",
]);

export interface ReactionIconProps {
  /** raw reaction type from the envelope, e.g. "like", "Like" */
  reactionType: string;
}

export function ReactionIcon({ reactionType }: ReactionIconProps) {
  const lower = reactionType.toLowerCase();
  const flavor = GLOSSARY_REACTIONS.has(lower);

  if (!flavor) {
    return (
      <span className="inline-flex items-center rounded-full border border-border bg-background px-2 py-0.5 text-xs font-semibold">
        {reactionType}
      </span>
    );
  }

  return (
    <img
      src={`/assets/reaction-${lower}.png`}
      className="w-5 h-5 object-contain"
      alt={reactionType}
      title={reactionType}
    />
  );
}
