/**
 * Centralized fetch client for /api/* endpoints.
 *
 * Every API call goes through this seam so the Express backend on :3333 is reached
 * through the Vite /api proxy (no hardcoded localhost URLs). json() is assumed; non-2xx
 * responses throw with the server body.
 */
export async function fetchClient(
  input: RequestInfo | URL,
  init?: RequestInit
): Promise<Response> {
  const res = await fetch(input, {
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...init?.headers,
    },
    ...init,
  });

  if (!res.ok) {
    let body: unknown;

    try {
      body = await res.json();
    } catch {
      body = await res.text();
    }

    throw new Error(`API ${res.status} ${res.statusText}`, { cause: body });
  }

  return res;
}

/**
 * Convenience wrapper that resolves JSON body for GET-style calls.
 */
export async function getJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetchClient(path, init);

  // SAFETY: the caller asserts T; getJson trusts the endpoint's JSON shape.
  return res.json() as T;
}

/**
 * Payload for POST action endpoints; must be JSON-serializable.
 * The receiving endpoint validates its structure.
 */
export interface JsonBody {
  deletions?: string[];
  commentEdits?: Record<string, string>;
  deep?: boolean;
  limit?: number;
}

/**
 * POST helper for action endpoints that return JSON bodies.
 * `body` is JSON-serializable; the receiving endpoint validates it.
 */
export async function postJson<T>(
  path: string,
  body: JsonBody,
  init?: RequestInit
): Promise<T> {
  const res = await fetchClient(path, {
    method: "POST",
    body: JSON.stringify(body),
    ...init,
  });

  // SAFETY: the caller asserts T; postJson trusts the endpoint's JSON shape.
  return res.json() as T;
}
