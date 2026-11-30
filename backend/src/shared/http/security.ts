import type { RequestHandler } from "express";
import { getEnv } from "../env";

export const httpSecurity: RequestHandler = (req,res,next) => {
  const { APP_URL } = getEnv();
  res.set({
    "X-Content-Type-Options":"nosniff",
    "X-Frame-Options":"DENY",
    "Referrer-Policy":"strict-origin-when-cross-origin",
    "Permissions-Policy":"camera=(), microphone=(), geolocation=(self)",
    "Content-Security-Policy":"base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'",
  });
  if (APP_URL.startsWith("https:")) res.set("Strict-Transport-Security","max-age=31536000");
  res.vary("Origin");
  if (req.headers.origin === APP_URL) {
    res.set("Access-Control-Allow-Origin", APP_URL);
    res.set("Access-Control-Allow-Credentials", "true");
    if (req.method === "OPTIONS") {
      res.set("Access-Control-Allow-Methods","GET, POST, PATCH, PUT, DELETE, OPTIONS");
      res.set("Access-Control-Allow-Headers","Content-Type, Idempotency-Key, X-Auth-Return-Redirect");
      res.sendStatus(204);
      return;
    }
  }
  next();
};
