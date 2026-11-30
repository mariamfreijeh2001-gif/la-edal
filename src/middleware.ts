import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, defaultLocale, isLocale } from "@/lib/i18n/config";
import { ADMIN_COOKIE, verifyAdminToken } from "@/features/admin/auth";

const PUBLIC_FILE = /\.(.*)$/;

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect the administration area.
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    const session = await verifyAdminToken(request.cookies.get(ADMIN_COOKIE)?.value);
    if (!session) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  // Leave API routes, admin, Next internals and static files alone.
  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/_next") ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const segment = pathname.split("/")[1];
  if (isLocale(segment)) {
    // Persist the visitor's language preference.
    const response = NextResponse.next();
    if (request.cookies.get(LOCALE_COOKIE)?.value !== segment) {
      response.cookies.set(LOCALE_COOKIE, segment, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    }
    return response;
  }

  // An unknown two-letter prefix (/fr/shop) is dropped rather than nested under a locale.
  const rest = /^[a-z]{2}$/i.test(segment) ? pathname.slice(segment.length + 1) || "/" : pathname;
  // No locale in the URL: use the saved preference, then Accept-Language, then English.
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  const accept = request.headers.get("accept-language") || "";
  const preferred = isLocale(saved) ? saved : /^ar\b|,\s*ar\b/i.test(accept) ? "ar" : defaultLocale;

  const url = request.nextUrl.clone();
  url.pathname = `/${preferred}${rest === "/" ? "" : rest}`;
  const redirect = NextResponse.redirect(url);
  redirect.headers.set("Vary", "Accept-Language, Cookie");
  return redirect;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
