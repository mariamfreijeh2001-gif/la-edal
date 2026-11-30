/** URL and path validation for values entered in the admin or stored in content. */

/** Accepts absolute http(s) URLs only; returns "" for anything else. */
export function safeHttpUrl(value: string | undefined | null): string {
  if (!value) return "";
  try {
    const u = new URL(value.trim());
    return u.protocol === "http:" || u.protocol === "https:" ? u.toString() : "";
  } catch {
    return "";
  }
}

/**
 * Accepts a same-origin asset path (/assets/…) or an https URL from an allowed
 * image host (configured through NEXT_PUBLIC_IMAGE_HOSTS or the Supabase URL).
 */
export function safeImageSrc(value: string | undefined | null): string {
  if (!value) return "";
  const v = value.trim();
  if (/^\/(?!\/)[A-Za-z0-9/_\-.%]+$/.test(v)) return v;
  try {
    const u = new URL(v);
    if (u.protocol !== "https:") return "";
    return allowedImageHosts().some((h) => u.hostname === h) ? u.toString() : "";
  } catch {
    return "";
  }
}

export function allowedImageHosts(): string[] {
  const hosts = new Set<string>();
  const extra = process.env.NEXT_PUBLIC_IMAGE_HOSTS;
  if (extra) extra.split(",").map((h) => h.trim()).filter(Boolean).forEach((h) => hosts.add(h));
  const sb = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (sb) { try { hosts.add(new URL(sb).hostname); } catch { /* ignore */ } }
  return Array.from(hosts);
}

/** Serialises JSON for a <script type="application/ld+json"> without allowing `</script>` injection. */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
