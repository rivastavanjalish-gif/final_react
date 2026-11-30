import { apiRequest } from "@/shared/api/client";

export async function signIn(
  provider: "credentials" | "google",
  options: {
    callbackUrl: string;
    email?: string;
    password?: string;
    redirect?: boolean;
  },
) {
  const csrf = await apiRequest("/api/auth/csrf");
  if (!csrf.ok) throw new Error("Unable to start sign-in");
  const { csrfToken } = await csrf.json();
  const params = new URLSearchParams({
    csrfToken,
    callbackUrl: new URL(options.callbackUrl, location.origin).href,
  });
  if (options.email) params.set("email", options.email);
  if (options.password) params.set("password", options.password);
  const path = provider === "google" ? "signin/google" : "callback/credentials";
  const response = await apiRequest("/api/auth/" + path, {
    method: "POST",
    headers: { "X-Auth-Return-Redirect": "1" },
    body: params,
  });
  const { url } = await response.json();
  if (!url) throw new Error("Invalid sign-in response");
  const dest = new URL(url, location.origin);
  if (provider === "google") location.assign(dest.href);
  return { ok: response.ok, error: dest.searchParams.get("error") };
}

export async function getSessionUser() {
  const response = await apiRequest("/api/auth/session");
  if (!response.ok) throw new Error("Unable to load session");
  const session = await response.json();
  return session?.user as
    | { id: string; name: string; role: "CUSTOMER" | "OWNER" | "ADMIN" }
    | undefined;
}

export async function signOut({ callbackUrl }: { callbackUrl: string }) {
  const { csrfToken } = await (await apiRequest("/api/auth/csrf")).json();
  const response = await apiRequest("/api/auth/signout", {
    method: "POST",
    headers: { "X-Auth-Return-Redirect": "1" },
    body: new URLSearchParams({ csrfToken, callbackUrl }),
  });
  if (!response.ok) throw new Error("Unable to sign out");
  location.assign(callbackUrl);
}
