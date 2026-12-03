/**
 * Minimal structured logger. Server code logs JSON lines so a hosting
 * provider (Vercel, Supabase edge logs) can filter them; in the browser it
 * falls back to the console. Never log secrets or full customer records.
 */
type Level = "debug" | "info" | "warn" | "error";

function emit(level: Level, event: string, data?: Record<string, unknown>) {
  const entry = { level, event, time: new Date().toISOString(), ...(data ?? {}) };
  const line = JSON.stringify(entry);
  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else if (process.env.NODE_ENV !== "production" || level === "info") console.log(line);
}

export const logger = {
  debug: (event: string, data?: Record<string, unknown>) => emit("debug", event, data),
  info: (event: string, data?: Record<string, unknown>) => emit("info", event, data),
  warn: (event: string, data?: Record<string, unknown>) => emit("warn", event, data),
  error: (event: string, err?: unknown, data?: Record<string, unknown>) => {
    const e = err as { message?: unknown; code?: unknown; details?: unknown; hint?: unknown } | null;
    const message = err instanceof Error ? err.message : e && typeof e === "object" && "message" in e ? String(e.message) : String(err ?? "");
    const extra = e && typeof e === "object" && !(err instanceof Error) ? { code: e.code, details: e.details, hint: e.hint } : {};
    emit("error", event, { ...(data ?? {}), ...extra, message, stack: err instanceof Error ? err.stack : undefined });
  },
};
