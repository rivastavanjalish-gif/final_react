export function apiRequest(path: string, options: RequestInit = {}) {
  const base = import.meta.env.VITE_API_BASE_URL || window.location.origin;
  return fetch(new URL(path, base), { ...options, credentials: "include" });
}
