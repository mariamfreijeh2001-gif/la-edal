"use client";
import { useEffect } from "react";

/**
 * Next renders `notFound()` responses inside its own bare <html> shell, which
 * drops the locale layout's lang/dir/font classes. The layout wraps its
 * content in a `lang`/`dir` element so styling still applies; this syncs the
 * same attributes onto <html> after hydration for assistive technology and
 * the browser's own direction handling.
 */
export function DocumentAttributes({ lang, dir, className }: { lang: string; dir: "ltr" | "rtl"; className: string }) {
  useEffect(() => {
    const el = document.documentElement;
    if (el.lang !== lang) el.lang = lang;
    if (el.dir !== dir) el.dir = dir;
    for (const c of className.split(" ").filter(Boolean)) el.classList.add(c);
  }, [lang, dir, className]);
  return null;
}
