/**
 * Site-level configuration read from public environment variables.
 * Defaults keep a fresh clone working locally without any `.env`.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

/** Indexing stays off until real products and business information are approved. */
export const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export const SITE_NAME = "LA EDEL";

/** Sample/demo notices (sample badge, packaging-concept note, footer line) stay on until real content ships: set NEXT_PUBLIC_SAMPLE_CONTENT=false to hide them. */
export const SHOW_SAMPLE_NOTICES = process.env.NEXT_PUBLIC_SAMPLE_CONTENT !== "false";

/** Last editorial content change; used as lastmod for static sitemap entries. Update on content releases. */
export const CONTENT_UPDATED = "2026-11-30";

/** The dashboard's host when it lives on its own subdomain (e.g. admin.laedel.qa); empty keeps it at /admin on the site. */
export const ADMIN_HOST = process.env.ADMIN_HOST || "";
