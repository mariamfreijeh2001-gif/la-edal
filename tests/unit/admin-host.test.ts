import { describe, expect, it } from "vitest";
import { adminUrl, routeForHost } from "@/lib/admin-host";

describe("dashboard host routing", () => {
  const ADMIN = "admin.laedel.qa";
  it("does nothing without ADMIN_HOST", () => {
    expect(routeForHost("laedel.qa", "/admin/orders", undefined)).toEqual({ action: "next" });
    expect(routeForHost("laedel.qa", "/en/shop", "")).toEqual({ action: "next" });
  });
  it("serves clean paths on the admin host and redirects /admin-prefixed ones", () => {
    expect(routeForHost(ADMIN, "/", ADMIN)).toEqual({ action: "rewrite", path: "/admin" });
    expect(routeForHost(ADMIN, "/orders", ADMIN)).toEqual({ action: "rewrite", path: "/admin/orders" });
    expect(routeForHost("ADMIN.laedel.qa:443", "/orders", ADMIN)).toEqual({ action: "rewrite", path: "/admin/orders" });
    expect(routeForHost(ADMIN, "/admin/orders", ADMIN)).toEqual({ action: "redirect", path: "/orders" });
    expect(routeForHost(ADMIN, "/admin", ADMIN)).toEqual({ action: "redirect", path: "/" });
    expect(routeForHost(ADMIN, "/_next/static/x.js", ADMIN)).toEqual({ action: "next" });
    expect(routeForHost(ADMIN, "/robots.txt", ADMIN)).toEqual({ action: "robots" });
    expect(routeForHost(ADMIN, "/api/search", ADMIN)).toEqual({ action: "block" });
  });
  it("hides the dashboard on the shop's host", () => {
    expect(routeForHost("laedel.qa", "/admin", ADMIN)).toEqual({ action: "block" });
    expect(routeForHost("www.laedel.qa", "/admin/login", ADMIN)).toEqual({ action: "block" });
    expect(routeForHost("laedel.qa", "/en/shop", ADMIN)).toEqual({ action: "next" });
    expect(routeForHost("laedel.qa", "/administration", ADMIN)).toEqual({ action: "next" });
  });
  it("builds dashboard links for emails on either setup", () => {
    expect(adminUrl("/orders/ord_1", "https://laedel.qa", ADMIN)).toBe("https://admin.laedel.qa/orders/ord_1");
    expect(adminUrl("/admin/orders/ord_1", "https://laedel.qa", ADMIN)).toBe("https://admin.laedel.qa/orders/ord_1");
    expect(adminUrl("/login", "https://laedel.qa/", "")).toBe("https://laedel.qa/admin/login");
    expect(adminUrl("/", "https://laedel.qa", ADMIN)).toBe("https://admin.laedel.qa");
  });
});
