import Link from "next/link";
import { Wordmark } from "@/components/brand/Logo";
import { SHOW_SAMPLE_NOTICES } from "@/config/site";
import { InstagramIcon, TikTokIcon } from "@/components/icons";
import { getDictionary, href, fmt } from "@/lib/i18n";
import type { Category, Locale, SiteSettings } from "@/types/index";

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
  const linkCls = "text-[13px] text-ivory/80 transition-colors hover:text-gold-soft";

  return (
    <footer className="relative bg-green text-ivory">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold to-transparent" />
      <div className="container-edel py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr_0.8fr]">
          <div>
            <Wordmark className="h-5 w-auto text-gold" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/80">{d.brand.statement}</p>
            <div className="mt-8 flex items-center gap-4">
              {settings.social.instagram && (
                <a href={settings.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="text-gold-soft hover:text-gold"><InstagramIcon className="h-5 w-5" /></a>
              )}
              {settings.social.tiktok && (
                <a href={settings.social.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok" className="text-gold-soft hover:text-gold"><TikTokIcon className="h-5 w-5" /></a>
              )}
            </div>
          </div>
          {groups.map((g) => (
            <div key={g.title}>
              <h3 className="font-body text-[11px] uppercase tracking-[0.22em] text-gold [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-[13px]">{g.title}</h3>
              <ul className="mt-5 space-y-3">
                {g.links.map(([label, to]) => (
                  <li key={to}><Link href={href(locale, to)} className={linkCls}>{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="font-body text-[11px] uppercase tracking-[0.22em] text-gold [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-[13px]">{d.footer.world}</h3>
            <ul className="mt-5 space-y-3">
              {world.map(([label, to, show]) =>
                !show ? null : to.startsWith("http") ? (
                  <li key={label}><a href={to} target="_blank" rel="noreferrer" className={linkCls}>{label}</a></li>
                ) : (
                  <li key={label}><Link href={href(locale, to)} className={linkCls}>{label}</Link></li>
                ),
              )}
            </ul>
          </div>
          <div>
            <h3 className="font-body text-[11px] uppercase tracking-[0.22em] text-gold [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-[13px]">{d.footer.legal}</h3>
            <ul className="mt-5 space-y-3">
              <li><Link href={href(locale, "/privacy")} className={linkCls}>{d.footer.privacy}</Link></li>
              <li><Link href={href(locale, "/terms")} className={linkCls}>{d.footer.terms}</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-center gap-6 border-t border-gold/30 pt-8 sm:flex-row sm:justify-between">
          <p className="text-xs text-ivory/60">{fmt(d.footer.copyright, { year: new Date().getFullYear() })}</p>
          {SHOW_SAMPLE_NOTICES && <p className="text-xs text-ivory/70">{d.footer.demoNotice}</p>}
        </div>
      </div>
    </footer>
  );
}
