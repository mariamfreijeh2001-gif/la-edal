import "server-only";
import { headers } from "next/headers";

/**
 * Small fixed-window limiter keyed by client IP and action name. State is per
 * process, so on a multi-instance host it limits per instance; it is a brake
 * on abuse of the public forms and test checkout, not an authentication
 * control. Swap for a shared store (Upstash, Redis) when traffic warrants it.
 */
const WINDOW_MS = 10 * 60 * 1000;
const buckets = new Map<string, { count: number; reset: number }>();

async function clientKey() {
  const h = await headers();
  const fwd = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  return fwd || h.get("x-real-ip") || "local";
}

/** Returns true while the caller is under `max` calls per ten minutes for `action`. */
export async function rateLimit(action: string, max: number): Promise<boolean> {
  const key = `${action}:${await clientKey()}`;
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || b.reset < now) { buckets.set(key, { count: 1, reset: now + WINDOW_MS }); return true; }
  b.count += 1;
  if (buckets.size > 10_000) for (const [k, v] of buckets) if (v.reset < now) buckets.delete(k);
  return b.count <= max;
}
