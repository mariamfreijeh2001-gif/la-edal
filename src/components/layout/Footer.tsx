import Link from "next/link";
import { Wordmark } from "@/components/brand/Logo";
import { FooterGroup } from "@/components/layout/FooterGroup";
import { SHOW_SAMPLE_NOTICES } from "@/config/site";
import { getDictionary, href, fmt } from "@/lib/i18n";
import type { Category, Locale, SiteSettings } from "@/types/index";

/** Green footer, hairline-ruled, labels in small caps. Gold stays on the wordmark only. */
export function Footer({ locale, settings, categories }: { locale: Locale; settings: SiteSettings; categories: Category[] }) {
  const d = getDictionary(locale);
  // Size guide, delivery, returns and FAQ links are withheld from the footer until those pages are confirmed (owner, 2 December 2026).
  const groups = [
    { title: d.footer.discover, links: [
      [d.nav.newArrivals, "/new-arrivals"], [d.nav.shopAll, "/shop"], ...categories.filter((c) => c.kind === "dresses").map((c): [string, string] => [c.name[locale], `/${c.slug}`]),
    ] },
  ];
  const world: Array<[string, string, boolean]> = [
    [d.footer.story, "/about", true],
    [d.footer.contact, "/contact", true],
    [d.footer.instagram, settings.social.instagram, Boolean(settings.social.instagram)],
    [d.footer.tiktok, settings.social.tiktok, Boolean(settings.social.tiktok)],
  ];
  const linkCls = "text-[13px] text-ivory/75 transition-colors duration-150 hover:text-ivory";

  return (
    <footer className="bg-green text-ivory">
      <div className="container-edel pb-6 pt-10 lg:pb-8 lg:pt-14">
        <div className="grid gap-y-0 sm:gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="pb-8 sm:pb-0 lg:col-span-5">
            <Wordmark className="h-3.5 w-auto text-gold" />
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-ivory/70">{d.brand.statement}</p>
          </div>
          {groups.map((g) => (
            <div key={g.title} className="lg:col-span-3 lg:col-start-7">
              <FooterGroup title={g.title}>
                <ul className="space-y-2">
                  {g.links.map(([label, to]) => (
                    <li key={to}><Link href={href(locale, to)} className={linkCls}>{label}</Link></li>
                  ))}
                </ul>
              </FooterGroup>
            </div>
          ))}
          <div className="lg:col-span-3">
            <FooterGroup title={d.footer.world}>
              <ul className="space-y-2">
                {world.map(([label, to, show]) =>
                  !show ? null : to.startsWith("http") ? (
                    <li key={label}><a href={to} target="_blank" rel="noreferrer" className={linkCls}>{label}</a></li>
                  ) : (
                    <li key={label}><Link href={href(locale, to)} className={linkCls}>{label}</Link></li>
                  ),
                )}
              </ul>
            </FooterGroup>
          </div>
        </div>
        {/* The bottom line: the copyright, the legal pages and the sample notice, small */}
        <div className="mt-8 flex flex-col gap-3 border-t border-ivory/15 pt-5 text-[11px] text-ivory/60 lg:mt-10 lg:flex-row lg:items-center lg:justify-between">
          <p>{fmt(d.footer.copyright, { year: new Date().getFullYear() })}</p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <li><Link href={href(locale, "/privacy")} className="transition-colors hover:text-ivory">{d.footer.privacy}</Link></li>
            <li><Link href={href(locale, "/terms")} className="transition-colors hover:text-ivory">{d.footer.terms}</Link></li>
            {SHOW_SAMPLE_NOTICES && <li className="text-ivory/45">{d.footer.demoNotice}</li>}
          </ul>
        </div>
      </div>
    </footer>
  );
}
