import Link from "next/link";
import { Monogram } from "@/components/brand/Logo";
import { getDictionary, href, isLocale } from "@/lib/i18n";
import { headers } from "next/headers";

export default async function NotFound() {
  const h = await headers();
  const seg = (h.get("x-invoke-path") ?? h.get("referer") ?? "").split("/").find((s) => isLocale(s));
  const locale = isLocale(seg) ? seg : "en";
  const d = getDictionary(locale);
  return (
    <section className="container-edel flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <Monogram className="h-14 w-14 text-gold" />
      <h1 className="display-md mt-8 text-green">{d.errors.notFoundTitle}</h1>
      <p className="lede mt-4 max-w-md">{d.errors.notFoundBody}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href={href(locale, "/shop")} className="btn-primary">{d.common.discoverCollection}</Link>
        <Link href={href(locale, "/")} className="btn-outline">{d.common.home}</Link>
      </div>
    </section>
  );
}
