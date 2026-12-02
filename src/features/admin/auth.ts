import { ADMIN_COOKIE } from "@/constants";
import type { AdminRole } from "@/types/index";

/**
 * Admin session tokens: HMAC-SHA256 signed payloads using Web Crypto so the
 * same code runs in the edge middleware and in server components.
 */
function secret() {
  const s = process.env.ADMIN_SESSION_SECRET;
  if (s && s.length >= 32) return s;
  if (process.env.NODE_ENV === "production") throw new Error("ADMIN_SESSION_SECRET must be set in production (at least 32 random characters)");
  if (s) return s; // short secrets tolerated outside production
  return "la-edel-dev-only-secret-change-me";
}

const enc = new TextEncoder();
const b64 = (buf: ArrayBuffer | Uint8Array) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64 = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(s.length / 4) * 4, "=")), (c) => c.charCodeAt(0));

async function key() {
  return crypto.subtle.importKey("raw", enc.encode(secret()), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

export interface AdminSession { sub: string; name: string; mode: "demo" | "supabase"; role: AdminRole; exp: number }

export async function signAdminToken(session: Omit<AdminSession, "exp">, ttlSeconds = 60 * 60 * 12) {
  const payload = { ...session, exp: Math.floor(Date.now() / 1000) + ttlSeconds };
  const body = b64(enc.encode(JSON.stringify(payload)));
  const sig = b64(await crypto.subtle.sign("HMAC", await key(), enc.encode(body)));
  return `${body}.${sig}`;
}

export async function verifyAdminToken(token: string | undefined | null): Promise<AdminSession | null> {
  if (!token) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  try {
    const ok = await crypto.subtle.verify("HMAC", await key(), unb64(sig), enc.encode(body));
    if (!ok) return null;
    const session = JSON.parse(new TextDecoder().decode(unb64(body))) as AdminSession;
    if (session.exp < Math.floor(Date.now() / 1000)) return null;
    if (session.role !== "owner" && session.role !== "admin" && session.role !== "staff") return null; // tokens from before roles existed
    return session;
  } catch {
    return null;
  }
}

export { ADMIN_COOKIE };

/** Demo password used only when Supabase auth is not configured. */
export function demoAdminPassword() {
  const p = process.env.ADMIN_DEMO_PASSWORD;
  if (p) return p;
  if (process.env.NODE_ENV === "production") return null;
  return "laedel-admin";
}
