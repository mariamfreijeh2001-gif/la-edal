import Link from "next/link";
import { Monogram } from "@/components/brand/Logo";
import { getDictionary, href, isLocale } from "@/lib/i18n";
import { cookies, headers } from "next/headers";
import { LOCALE_COOKIE } from "@/lib/i18n/config";

export default async function NotFound() {
  // Not-found pages receive no route params; the middleware stores the locale
  // of every request in a cookie before responding, so that is the reliable source.
  const saved = (await cookies()).get(LOCALE_COOKIE)?.value;
  const h = await headers();
  const seg = (h.get("x-invoke-path") ?? h.get("referer") ?? "").split("/").find((s) => isLocale(s));
  const locale = isLocale(saved) ? saved : isLocale(seg) ? seg : "en";
  const d = getDictionary(locale);
  return (
    <section className="container-edel flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <Monogram className="h-14 w-14 text-gold" />
      <h1 className="display-md mt-8 text-green">{d.errors.notFoundTitle}</h1>
      <p className="lede mt-4 max-w-md">{d.errors.notFoundBody}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href={href(locale, "/shop")} className="btn-primary max-sm:w-full">{d.common.discoverCollection}</Link>
        <Link href={href(locale, "/")} className="btn-outline max-sm:w-full">{d.common.home}</Link>
      </div>
    </section>
  );
}
