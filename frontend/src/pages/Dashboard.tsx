import * as React from "react";
import { useState, useMemo, useEffect } from "react";
import { useApi, useSSE, useScan, usePurge, useShutdown } from "@/hooks/useApi";
import { getJson, postJson } from "@/lib/api";
import { DataTable } from "@/components/dashboard/DataTable";
import { ScanButton } from "@/components/dashboard/ScanButton";
import { ActivityLog } from "@/components/dashboard/ActivityLog";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopHeader } from "@/components/layout/TopHeader";
import { PageContainer } from "@/components/layout/PageContainer";
import { AppShell } from "@/components/layout/AppShell";
import { CommentEditor } from "@/components/dashboard/CommentEditor";
import type { ColumnFilters, TableRow } from "@/components/dashboard/DataTable";

interface EnvelopeItem {
  key?: string;
  author?: string;
  headline?: string;
  dateTime?: string;
  date?: string;
  postExcerpt?: string;
  post?: string;
  postText?: string;
  textSnippet?: string;
  body?: string;
  postTitle?: string;
  text?: string;
  comment?: string;
  state?: string;
  reactionType?: string;
  likeType?: string;
  type?: string;
}

const COMMENT_COLUMNS = [
  { key: "poster", header: "Poster", filterable: true },
  { key: "headline", header: "Headline", filterable: true },
  { key: "date", header: "Date", filterable: false },
  { key: "post", header: "Post", filterable: true },
  { key: "text", header: "Comment (Click to Edit)", filterable: true },
];

const REACTION_COLUMNS = [
  { key: "poster", header: "Poster", filterable: true },
  { key: "headline", header: "Headline", filterable: true },
  { key: "date", header: "Date", filterable: false },
  { key: "post", header: "Post", filterable: true },
  { key: "reaction", header: "Reaction", filterable: true },
];

function escapeHtml(value: string): string {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "--";
  const s = String(dateStr).trim();

  if (!s) return "--";

  if (/^\d+\s*(mo|d|yr|w|h|m|s)$/i.test(s) || /^\d+[a-z]+$/i.test(s))
    return escapeHtml(s);
  const d = new Date(s);

  if (!isNaN(d.getTime())) {
    const now = new Date();

    const diffMonths =
      (now.getFullYear() - d.getFullYear()) * 12 +
      (now.getMonth() - d.getMonth());

    if (diffMonths < 1) {
      const diffDays = Math.floor((now - d) / (1000 * 60 * 60 * 24));

      return diffDays <= 0 ? "Today" : diffDays + "d";
    }

    if (diffMonths < 12) return diffMonths + "mo";

    return Math.floor(diffMonths / 12) + "yr";
  }

  return escapeHtml(s);
}

function extractPostExcerpt(item: EnvelopeItem): string {
  const raw =
    item?.postExcerpt ??
    item?.post ??
    item?.postText ??
    item?.textSnippet ??
    item?.body ??
    item?.postTitle ??
    "—";

  return escapeHtml(String(raw));
}

function mapCommentItem(item: EnvelopeItem, idx: number) {
  const key = item?.key ?? `comment-${idx}`;
  const author = item?.author ?? "—";
  const headline = item?.headline ?? "—";
  const date = formatDate(item?.dateTime ?? item?.date);
  const post = extractPostExcerpt(item);
  const text = escapeHtml(item?.text ?? item?.comment ?? item?.body ?? "");

  return { key, poster: author, headline, date, post, text };
}

function mapReactionItem(item: EnvelopeItem, idx: number) {
  const key = item?.key ?? `reaction-${idx}`;
  const author = item?.author ?? "—";
  const headline = item?.headline ?? "—";
  const date = formatDate(item?.dateTime ?? item?.date);
  const post = extractPostExcerpt(item);

  const reactionType = escapeHtml(
    item?.state ?? item?.reactionType ?? item?.likeType ?? item?.type ?? "Like"
  );

  return { key, poster: author, headline, date, post, reaction: reactionType };
}

/**
 * Dashboard page shell.
 *
 * - Fetches /api/envelope/comments and /api/envelope/likes via useApi
 * - Subscribes to /api/purge/stream via useSSE for the activity log
 * - Triggers scans via useScan, batch purge via usePurge, shutdown via useShutdown
 * - Composes AppShell + Sidebar + PageContainer + dashboard widgets
 */
export function Dashboard() {
  const [activeTab, setActiveTab] = useState<"comments" | "reactions">(
    "comments"
  );

  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set());
  const [expandPosts, setExpandPosts] = useState(false);
  const [filters, setFilters] = useState<ColumnFilters>({});
  const [deepScan, setDeepScan] = useState(false);
  const [limit, setLimit] = useState(0);
  const [commentsScanning, setCommentsScanning] = useState(false);
  const [reactionsScanning, setReactionsScanning] = useState(false);
  const [commentEdits, setCommentEdits] = useState<Record<string, string>>({});
  const [comments, setComments] = useState<EnvelopeItem[]>([]);
  const [reactions, setReactions] = useState<EnvelopeItem[]>([]);

  const { data: _stats } = useApi<{
    scans: number;
    pending: number;
    purged: number;
  }>("/api/dashboard/stats");

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      const commentsEnv = await getJson("/api/envelope/comments");
      const likesEnv = await getJson("/api/envelope/likes");

      if (!cancelled) {
        // SAFETY: getJson returns unknown items; EnvelopeItem matches expected fields.
        setComments((commentsEnv?.items ?? []) as EnvelopeItem[]);
        // SAFETY: getJson returns unknown items; EnvelopeItem matches expected fields.
        setReactions((likesEnv?.items ?? []) as EnvelopeItem[]);
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  const commentRows = useMemo(() => comments.map(mapCommentItem), [comments]);

  const reactionRows = useMemo(
    () => reactions.map(mapReactionItem),
    [reactions]
  );

  const { messages } = useSSE();
  const { trigger: triggerScan } = useScan();
  const { execute: executePurge } = usePurge();
  const { shutdown } = useShutdown();

  const handleScan = async (type: "comments" | "reactions") => {
    if (type === "comments") setCommentsScanning(true);
    else setReactionsScanning(true);

    try {
      await triggerScan(type, deepScan, limit);
      const commentsEnv = await getJson("/api/envelope/comments");
      const likesEnv = await getJson("/api/envelope/likes");
      // SAFETY: getJson returns unknown items; EnvelopeItem matches expected fields.
      setComments((commentsEnv?.items ?? []) as EnvelopeItem[]);
      // SAFETY: getJson returns unknown items; EnvelopeItem matches expected fields.
      setReactions((likesEnv?.items ?? []) as EnvelopeItem[]);
    } catch {
      // scan failed; keep button state consistent
    } finally {
      if (type === "comments") setCommentsScanning(false);
      else setReactionsScanning(false);
    }
  };

  const handleCancelScan = async (type: "comments" | "reactions") => {
    await postJson("/api/scan/cancel", {});

    if (type === "comments") setCommentsScanning(false);
    else setReactionsScanning(false);
  };

  const handlePushUpdates = async () => {
    const deletions = Array.from(selectedKeys);

    await executePurge(deletions, commentEdits);

    setSelectedKeys(new Set());
    setCommentEdits({});
  };

  const handleShutdown = async () => {
    await shutdown();
  };

  const handleSelectAll = (checked: boolean) => {
    const rows = activeTab === "comments" ? commentRows : reactionRows;
    setSelectedKeys(
      checked ? new Set(rows.map((r) => String(r.key))) : new Set()
    );
  };

  const handleSelectRow = (key: string, checked: boolean) => {
    setSelectedKeys((prev) => {
      const next = new Set(prev);

      if (checked) next.add(key);
      else next.delete(key);

      return next;
    });
  };

  const handleFilter = (col: string, value: string) => {
    setFilters((prev) => ({ ...prev, [col]: value }));
  };

  const handleCommentEdit = (rowKey: string, value: string) => {
    setCommentEdits((prev) => ({ ...prev, [rowKey]: value }));
  };

  const handleTabChange = (tab: "comments" | "reactions") => {
    setActiveTab(tab);
    setSelectedKeys(new Set());
  };

  useEffect(() => {
    document.querySelectorAll(".post-text-wrap").forEach((el) => {
      el.classList.toggle("expanded-post", expandPosts);
      el.classList.toggle("collapsed-post", !expandPosts);
    });
  }, [expandPosts]);

  const filteredCommentRows = useMemo(() => {
    const f = filters;

    return commentRows.filter((r) => {
      const poster = String(r.poster || "").toLowerCase();
      const headline = String(r.headline || "").toLowerCase();
      const post = String(r.post || "").toLowerCase();
      const text = String(r.text || "").toLowerCase();

      if (f.poster && poster.indexOf(f.poster.toLowerCase()) === -1)
        return false;

      if (f.headline && headline.indexOf(f.headline.toLowerCase()) === -1)
        return false;

      if (f.post && post.indexOf(f.post.toLowerCase()) === -1) return false;

      if (f.text && text.indexOf(f.text.toLowerCase()) === -1) return false;

      return true;
    });
  }, [commentRows, filters]);

  const filteredReactionRows = useMemo(() => {
    const f = filters;
    const rt = (f.reactionType || "").toLowerCase();

    return reactionRows.filter((r) => {
      const poster = String(r.poster || "").toLowerCase();
      const headline = String(r.headline || "").toLowerCase();
      const post = String(r.post || "").toLowerCase();
      const reactionType = String(r.reaction || "").toLowerCase();

      if (f.poster && poster.indexOf(f.poster.toLowerCase()) === -1)
        return false;

      if (f.headline && headline.indexOf(f.headline.toLowerCase()) === -1)
        return false;

      if (f.post && post.indexOf(f.post.toLowerCase()) === -1) return false;

      if (rt && reactionType !== rt) return false;

      return true;
    });
  }, [reactionRows, filters]);

  const renderCell = (colKey: string, row: TableRow) => {
    const key = String(row.key);

    if (activeTab === "comments") {
      if (colKey === "text") {
        return (
          <CommentEditor
            rowKey={key}
            value={String(row.text ?? "")}
            onEdit={handleCommentEdit}
          />
        );
      }
    }

    if (activeTab === "reactions") {
      if (colKey === "reaction") {
        const reactionType = String(row.reaction ?? "Like");
        const lower = reactionType.toLowerCase();

        const flavor = [
          "like",
          "celebrate",
          "support",
          "love",
          "insightful",
          "funny",
        ].includes(lower);

        if (flavor) {
          return (
            <img
              src={`/assets/reaction-${lower}.png`}
              className="w-5 h-5 object-contain"
              alt={reactionType}
              title={reactionType}
            />
          );
        }

        return (
          <span className="inline-flex items-center rounded-full border border-border bg-background px-2 py-0.5 text-xs font-semibold">
            {reactionType}
          </span>
        );
      }
    }

    return String(row[colKey] ?? "—");
  };

  return (
    <AppShell
      header={<TopHeader>LinkedIn Purge — Live Dashboard</TopHeader>}
      sidebar={
        <Sidebar
          activeTab={activeTab}
          onTabChange={handleTabChange}
          commentsCount={comments.length}
          reactionsCount={reactions.length}
        />
      }
    >
      <PageContainer activeTab={activeTab}>
        <div className="flex flex-wrap gap-2 p-4 border-b border-border">
          <ScanButton
            type="comments"
            scanning={commentsScanning}
            onScan={handleScan}
            onCancel={handleCancelScan}
          />
          <ScanButton
            type="reactions"
            scanning={reactionsScanning}
            onScan={handleScan}
            onCancel={handleCancelScan}
          />
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={deepScan}
              onChange={(e) => setDeepScan(e.target.checked)}
              className="h-4 w-4"
            />
            <span className="text-sm text-muted-foreground">Deep Scan</span>
          </label>
          <label className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Limit:</span>
            <input
              type="number"
              min="0"
              max="5000"
              value={limit}
              onChange={(e) => setLimit(parseInt(e.target.value) || 0)}
              className="w-20 px-2 py-1 border border-border rounded-sm text-sm"
            />
          </label>
          <button
            onClick={handlePushUpdates}
            className="bg-primary text-primary-foreground px-3 py-1.5 rounded-sm text-sm hover:bg-primary/90"
          >
            Push Updates (Delete & Edit)
          </button>
          <button
            onClick={handleShutdown}
            className="bg-destructive text-destructive-foreground px-3 py-1.5 rounded-sm text-sm hover:bg-destructive/90"
          >
            Shutdown App
          </button>
        </div>

        <div className="flex-1 flex flex-col min-h-0">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h2 className="text-sm font-medium">
              {activeTab === "comments" ? "Comments" : "Reactions"} (
              {activeTab === "comments"
                ? commentRows.length
                : reactionRows.length}
              )
            </h2>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 text-sm text-muted-foreground">
                <input
                  type="checkbox"
                  checked={expandPosts}
                  onChange={(e) => setExpandPosts(e.target.checked)}
                  className="h-4 w-4"
                />
                <span>Expand Posts</span>
              </label>
              {activeTab === "reactions" && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>Reaction:</span>
                  <select
                    value={filters.reactionType || ""}
                    onChange={(e) =>
                      handleFilter("reactionType", e.target.value)
                    }
                    className="w-40 px-2 py-1 border border-border rounded-sm bg-background text-sm"
                  >
                    <option value="">All</option>
                    <option value="like">Like</option>
                    <option value="celebrate">Celebrate</option>
                    <option value="support">Support</option>
                    <option value="love">Love</option>
                    <option value="insightful">Insightful</option>
                    <option value="funny">Funny</option>
                  </select>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 p-4 border-b border-border">
            <span className="text-sm text-muted-foreground">Select all</span>
            <input
              type="checkbox"
              checked={selectedKeys.size > 0}
              onChange={(e) => handleSelectAll(e.target.checked)}
              className="h-4 w-4"
            />
          </div>

          {activeTab === "comments" ? (
            <div className="flex-1 min-h-0">
              <DataTable
                columns={COMMENT_COLUMNS}
                rows={filteredCommentRows}
                selectedKeys={selectedKeys}
                onSelectAll={handleSelectAll}
                onSelectRow={handleSelectRow}
                onFilter={handleFilter}
                filters={filters}
                renderCell={renderCell}
              />
            </div>
          ) : (
            <div className="flex-1 min-h-0">
              <DataTable
                columns={REACTION_COLUMNS}
                rows={filteredReactionRows}
                selectedKeys={selectedKeys}
                onSelectAll={handleSelectAll}
                onSelectRow={handleSelectRow}
                onFilter={handleFilter}
                filters={filters}
                renderCell={renderCell}
              />
            </div>
          )}

          <ActivityLog messages={messages} />
        </div>
      </PageContainer>
    </AppShell>
  );
}
