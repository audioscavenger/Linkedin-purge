import { useState, useEffect } from "react";
import { getJson, postJson } from "@/lib/api";

/**
 * useApi - fetch a JSON endpoint once on mount / path change.
 * Returns { data, loading, error }. All calls go through lib/api.ts (Vite /api
 * proxy to Express :3333); no hardcoded localhost URLs.
 */
export function useApi<T>(path: string, init?: RequestInit) {
  const [data, setData] = useState<T | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;
    let controller: AbortController | null = null;

    const run = async () => {
      setLoading(true);
      setError(null);

      try {
        if (init?.method && init.method !== "GET") {
          const res = await fetch(path, {
            ...init,
            signal: controller?.signal ?? undefined,
          });

          if (!res.ok) throw new Error(`API ${res.status} ${res.statusText}`);
          // SAFETY: the caller asserts T; useApi trusts the endpoint's JSON shape.
          const result = (await res.json()) as T;

          if (!cancelled) setData(result);
        } else {
          const result = await getJson<T>(path, {
            ...init,
            signal: controller?.signal ?? undefined,
          });

          if (!cancelled) setData(result);
        }
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e : new Error(String(e)));
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    run();

    return () => {
      cancelled = true;
      controller?.abort();
    };
  }, [path, JSON.stringify(init)]);

  return { data, loading, error };
}

/**
 * useScan - triggers a scan for comments or reactions.
 * Returns { trigger, loading, error }.
 */
export function useScan() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const trigger = async (
    type: "comments" | "reactions",
    deep = false,
    limit = 0
  ) => {
    setLoading(true);
    setError(null);

    try {
      const res = await postJson<{ ok: boolean; type: string }>(
        `/api/scan/${type === "reactions" ? "likes" : type}`,
        { deep, limit }
      );

      return res;
    } catch (e) {
      setError(e instanceof Error ? e : new Error(String(e)));
      throw e;
    } finally {
      setLoading(false);
    }
  };

  return { trigger, loading, error };
}

/**
 * usePurge - executes a batch purge with deletions and comment edits.
 * Returns { execute, loading, error }.
 */
export function usePurge() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const execute = async (
    deletions: string[],
    commentEdits: Record<string, string>
  ) => {
    setLoading(true);
    setError(null);

    try {
      const res = await postJson<{ ok: boolean }>("/api/purge/execute", {
        deletions,
        commentEdits,
      });

      return res;
    } catch (e) {
      setError(e instanceof Error ? e : new Error(String(e)));
      throw e;
    } finally {
      setLoading(false);
    }
  };

  return { execute, loading, error };
}

/**
 * useShutdown - shuts down the dashboard server.
 * Returns { shutdown, loading, error }.
 */
export function useShutdown() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const shutdown = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await postJson<{ ok: boolean }>("/api/shutdown", {});

      return res;
    } catch (e) {
      setError(e instanceof Error ? e : new Error(String(e)));
      throw e;
    } finally {
      setLoading(false);
    }
  };

  return { shutdown, loading, error };
}

/**
 * useSSE - subscribes to the SSE progress stream and appends log messages.
 * Returns { messages, connected }.
 */
export function useSSE() {
  const [messages, setMessages] = useState<string[]>([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const es = new EventSource("/api/purge/stream");
    let shutdown = false;

    const append = (msg: string) => {
      setMessages((prev) => [...prev, msg]);
    };

    es.addEventListener("hello", (e) => {
      setConnected(true);

      try {
        append(`Connected: ${JSON.parse(e.data).message}`);
      } catch {
        append("Connected to SSE stream.");
      }
    });
    es.addEventListener("progress", (e) => {
      try {
        const d = JSON.parse(e.data);

        if (d.message && d.message.indexOf("purge stream alive") === -1)
          append(`Progress: ${d.message}`);
      } catch {
        /* ignore parse errors */
      }
    });
    es.addEventListener("shutdown", () => {
      shutdown = true;
      setConnected(false);
      append("Server shut down.");

      try {
        es.close();
      } catch {
        /* ignore */
      }
    });
    es.onerror = () => {
      if (!shutdown) {
        setConnected(false);
        append("SSE connection lost. Reconnecting...");
      }
    };

    return () => {
      try {
        es.close();
      } catch {
        /* ignore */
      }
    };
  }, []);

  return { messages, connected };
}
