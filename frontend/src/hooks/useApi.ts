import React from "react";
import { fetchClient } from "@/lib/api";

/**
 * useApi hook placeholder.
 *
 * Thin wrapper over lib/api fetchClient; returns { data, loading, error }. Intended
 * for ticket 36+ to read /api/dashboard/* endpoints; the backend contract is not yet
 * finalised so this remains a stub that always resolves undefined.
 */
export function useApi<T>(path: string, init?: RequestInit) {
  const [data, setData] = React.useState<T | undefined>(undefined);
  const [loading, setLoading] = React.useState(false);
  const [err, setErr] = React.useState<Error | null>(null);

  const key = JSON.stringify(init);

  React.useEffect(() => {
    let cancelled = false;

    const run = async () => {
      if (cancelled) return;
      setLoading(true);

      try {
        const res = await fetchClient(path, init);

        if (!cancelled) {
          // SAFETY: res.json() returns unknown per lib.dom types; this hook is a
          // stub with no runtime validation yet, so cast to the caller-declared T.
          setData((await res.json()) as T);
          setErr(null);
        }
      } catch (e) {
        if (!cancelled) setErr(e instanceof Error ? e : new Error(String(e)));
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    run();

    return () => {
      cancelled = true;
    };
  }, [path, key]);

  return { data, loading, error: err };
}
