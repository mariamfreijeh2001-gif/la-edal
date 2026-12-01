import Link from "next/link";
import { Wordmark } from "@/components/brand/Logo";
import { FooterGroup } from "@/components/layout/FooterGroup";
import { SHOW_SAMPLE_NOTICES } from "@/config/site";
import { getDictionary, href, fmt } from "@/lib/i18n";
import type { Category, Locale, SiteSettings } from "@/types/index";

/** Green footer, hairline-ruled, labels in small caps. Gold stays on the wordmark only. */
export function Footer({ locale, settings, categories }: { locale: Locale; settings: SiteSettings; categories: Category[] }) {
  const d = getDictionary(locale);
  const groups = [
    { title: d.footer.discover, links: [
      [d.nav.newArrivals, "/new-arrivals"], [d.nav.shopAll, "/shop"], ...categories.filter((c) => c.kind === "dresses").map((c): [string, string] => [c.name[locale], `/${c.slug}`]),
    ] },
    { title: d.footer.care, links: [
      [d.footer.contact, "/contact"], [d.footer.sizeGuide, "/size-guide"], [d.footer.shipping, "/shipping"], [d.footer.returns, "/returns"], [d.footer.faqs, "/faq"],
    ] },
  ];
  const world: Array<[string, string, boolean]> = [
    [d.footer.story, "/about", true],
    [d.footer.packaging, "/experience", true],
    [d.footer.instagram, settings.social.instagram, Boolean(settings.social.instagram)],
    [d.footer.tiktok, settings.social.tiktok, Boolean(settings.social.tiktok)],
  ];
  const linkCls = "text-[13px] text-ivory/80 transition-colors duration-150 hover:text-ivory";
  const headCls = "font-body text-[11px] uppercase tracking-[0.12em] text-ivory/60 rtl:tracking-normal rtl:text-[13px]";

  return (
    <footer className="bg-green text-ivory">
      <div className="container-edel py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <Wordmark className="h-4 w-auto text-gold" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/75">{d.brand.statement}</p>
          </div>
          {groups.map((g) => (
            <div key={g.title} className="lg:col-span-2">
              <FooterGroup title={g.title}>
                <ul className="space-y-2.5">
                  {g.links.map(([label, to]) => (
                    <li key={to}><Link href={href(locale, to)} className={linkCls}>{label}</Link></li>
                  ))}
                </ul>
              </FooterGroup>
            </div>
          ))}
          <div className="lg:col-span-2">
            <h2 className={headCls}>{d.footer.world}</h2>
            <ul className="mt-4 space-y-2.5">
              {world.map(([label, to, show]) =>
                !show ? null : to.startsWith("http") ? (
                  <li key={label}><a href={to} target="_blank" rel="noreferrer" className={linkCls}>{label}</a></li>
                ) : (
                  <li key={label}><Link href={href(locale, to)} className={linkCls}>{label}</Link></li>
                ),
              )}
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h2 className={headCls}>{d.footer.legal}</h2>
            <ul className="mt-4 space-y-2.5">
              <li><Link href={href(locale, "/privacy")} className={linkCls}>{d.footer.privacy}</Link></li>
              <li><Link href={href(locale, "/terms")} className={linkCls}>{d.footer.terms}</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-ivory/15 pt-6 text-xs text-ivory/55 sm:flex-row sm:justify-between">
          <p>{fmt(d.footer.copyright, { year: new Date().getFullYear() })}</p>
          {SHOW_SAMPLE_NOTICES && <p>{d.footer.demoNotice}</p>}
        </div>
      </div>
    </footer>
  );
}
