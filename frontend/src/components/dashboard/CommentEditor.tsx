import * as React from "react";
import { Textarea } from "@/components/ui/textarea";

/**
 * CommentEditor (New York + Zinc). Click-to-edit inline comment cell. Clicking
 * the display text reveals a textarea sized generously with fixed dimensions;
 * clicking outside reverts unless the value changed.
 */
export interface CommentEditorProps {
  /** envelope row key */
  rowKey: string;
  /** current (committed) comment text */
  value: string;
  /** called when the user commits an edit */
  onEdit: (rowKey: string, value: string) => void;
}

export function CommentEditor({ rowKey, value, onEdit }: CommentEditorProps) {
  const [draft, setDraft] = React.useState(value);
  const [editing, setEditing] = React.useState(false);

  const beginEdit = () => {
    setDraft(value);
    setEditing(true);
  };

  const commit = () => {
    setEditing(false);

    if (draft !== value) onEdit(rowKey, draft);
  };

  const cancel = () => {
    setDraft(value);
    setEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      cancel();
    } else if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      commit();
    }
  };

  return (
    <div className="flex flex-col gap-1">
      {editing ? (
        <Textarea
          className="min-h-[70px] resize-y text-sm"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={handleKeyDown}
          rows={3}
        />
      ) : (
        <button
          type="button"
          className="flex w-full items-start rounded-sm border border-transparent bg-transparent px-1 py-1 text-left hover:bg-muted"
          onClick={beginEdit}
        >
          <span className="min-h-[45px] leading-6 break-words text-sm whitespace-pre-wrap">
            {value ? value : "Empty comment"}
          </span>
        </button>
      )}
    </div>
  );
}
