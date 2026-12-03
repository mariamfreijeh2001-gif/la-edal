/**
 * Routing for a dedicated dashboard host. With ADMIN_HOST set (for example
 * admin.laedel.qa), the dashboard is served only on that host, at clean paths
 * (admin.laedel.qa/orders), and the shop's own domain answers 404 for /admin.
 * Without it (localhost, preview deployments) the dashboard stays at /admin on
 * the same host. Pure and edge-safe so the middleware and tests share it.
 */
export type HostRoute =
  | { action: "next" }
  /** Serve the admin page for this clean path on the admin host. */
  | { action: "rewrite"; path: string }
  /** An /admin-prefixed path on the admin host: send the browser to the clean path. */
  | { action: "redirect"; path: string }
  /** The dashboard asked for on the shop's host: not found. */
  | { action: "block" }
  /** The admin host asked for something that is not the dashboard. */
  | { action: "robots" };

const PASS_THROUGH = /^\/(_next\/|favicon\.ico$|icon|apple-icon|manifest|assets\/)/;

export function normaliseHost(host: string | null | undefined) {
  return (host ?? "").split(":")[0].trim().toLowerCase();
}

export function routeForHost(host: string | null | undefined, pathname: string, adminHost: string | undefined): HostRoute {
  const admin = normaliseHost(adminHost);
  if (!admin) return { action: "next" };
  const isAdminHost = normaliseHost(host) === admin;
  if (isAdminHost) {
    if (PASS_THROUGH.test(pathname)) return { action: "next" };
    if (pathname === "/robots.txt") return { action: "robots" };
    if (pathname === "/admin" || pathname.startsWith("/admin/")) return { action: "redirect", path: pathname.slice("/admin".length) || "/" };
    if (pathname.startsWith("/api/")) return { action: "block" };
    return { action: "rewrite", path: pathname === "/" ? "/admin" : `/admin${pathname}` };
  }
  if (pathname === "/admin" || pathname.startsWith("/admin/")) return { action: "block" };
  return { action: "next" };
}

/** The absolute address of a dashboard path, for emails and invitations. */
export function adminUrl(path: string, siteUrl: string, adminHost: string | undefined) {
  const clean = path.startsWith("/admin") ? path.slice("/admin".length) || "/" : path;
  const admin = normaliseHost(adminHost);
  if (admin) return `https://${admin}${clean === "/" ? "" : clean}`;
  return `${siteUrl.replace(/\/$/, "")}/admin${clean === "/" ? "" : clean}`;
}
