import "./globals.css";
import Link from "next/link";
import { fontVariables } from "@/lib/fonts";
import { Monogram } from "@/components/brand/Logo";
import { getDictionary, href } from "@/lib/i18n";

/** Root 404 for paths outside the locale segment (no locale in the URL, so English). */
export default function RootNotFound() {
  const d = getDictionary("en");
  return (
    <html lang="en" className={fontVariables}>
      <body className="bg-ivory text-ink">
        <section className="container-edel flex min-h-screen flex-col items-center justify-center text-center">
          <Monogram className="h-14 w-14 text-gold" />
          <h1 className="display-md mt-8 text-green">{d.errors.notFoundTitle}</h1>
          <p className="lede mt-4 max-w-md">{d.errors.notFoundBody}</p>
          <div className="mt-8 flex gap-4"><Link href={href("en", "/shop")} className="btn-primary">{d.common.discoverCollection}</Link><Link href={href("en", "/")} className="btn-outline">{d.common.home}</Link></div>
        </section>
      </body>
    </html>
  );
}
