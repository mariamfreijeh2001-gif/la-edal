/**
 * Site-level configuration read from public environment variables.
 * Defaults keep a fresh clone working locally without any `.env`.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

/** Indexing stays off until real products and business information are approved. */
export const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export const SITE_NAME = "LA EDEL";

/** Last editorial content change; used as lastmod for static sitemap entries. Update on content releases. */
export const CONTENT_UPDATED = "2026-11-30";
