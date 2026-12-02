import "server-only";
import { headers } from "next/headers";
import { getProvider } from "@/services/data/provider";

/**
 * Fixed-window limiter keyed by client IP and action name. The window lives in
 * Postgres when Supabase is configured (shared across instances and deploys)
 * and in process memory in the demo. A brake on abuse of the public forms,
 * the checkout and the admin login, not an authentication control.
 */
const WINDOW_SECONDS = 10 * 60;

export async function clientKey() {
  const h = await headers();
  const fwd = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  return fwd || h.get("x-real-ip") || "local";
}

/** Returns true while the caller is under `max` calls per ten minutes for `action`. */
export async function rateLimit(action: string, max: number, windowSeconds = WINDOW_SECONDS): Promise<boolean> {
  const key = `${action}:${await clientKey()}`;
  return (await getProvider()).hitRateLimit(key, max, windowSeconds);
}
