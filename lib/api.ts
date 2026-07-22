// ─── API Base Client ──────────────────────────────────────────────────────────
// All backend calls go through here. Automatically injects JWT, handles 401.
// Base URL is read from NEXT_PUBLIC_API_BASE_URL (defaults to localhost:8000 in dev)

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  token?: string | null;
  params?: Record<string, string | number | boolean | undefined>;
};

export class ApiError extends Error {
  status: number;
  detail: string;

  constructor(status: number, detail: string) {
    super(detail);
    this.status = status;
    this.detail = detail;
    this.name = "ApiError";
  }
}

function buildUrl(path: string, params?: RequestOptions["params"]): string {
  const url = new URL(path, BASE_URL);
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null) {
        url.searchParams.append(k, String(v));
      }
    });
  }
  return url.toString();
}

export async function apiFetch<T = unknown>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  const { method = "GET", body, token, params } = options;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(buildUrl(path, params), {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    let detail = `HTTP ${res.status}`;
    try {
      const json = await res.json();
      detail = json?.detail ?? json?.message ?? detail;
    } catch {
      // ignore JSON parse error
    }

    // 401 → clear auth in store (store listens to this event)
    if (res.status === 401 && typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("smvd:auth:expired"));
    }

    throw new ApiError(res.status, detail);
  }

  // 204 No Content
  if (res.status === 204) return undefined as T;

  return res.json() as Promise<T>;
}

// ─── Typed API helpers ────────────────────────────────────────────────────────

export const api = {
  get: <T>(path: string, token?: string | null, params?: RequestOptions["params"]) =>
    apiFetch<T>(path, { method: "GET", token, params }),

  post: <T>(path: string, body: unknown, token?: string | null) =>
    apiFetch<T>(path, { method: "POST", body, token }),

  put: <T>(path: string, body: unknown, token?: string | null) =>
    apiFetch<T>(path, { method: "PUT", body, token }),

  patch: <T>(path: string, body: unknown, token?: string | null) =>
    apiFetch<T>(path, { method: "PATCH", body, token }),

  del: <T>(path: string, token?: string | null) =>
    apiFetch<T>(path, { method: "DELETE", token }),
};
