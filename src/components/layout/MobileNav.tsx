"use client";
import Link from "next/link";
import { Drawer } from "@/components/ui/Drawer";
import { Wordmark } from "@/components/brand/Logo";
import { useI18n } from "@/components/providers/I18nProvider";
import { href, otherLocale } from "@/lib/i18n/config";
import type { Category } from "@/types/index";

export function MobileNav({ open, onClose, categories, switchHref, onSwitch }: { open: boolean; onClose: () => void; categories: Category[]; switchHref: string; onSwitch?: (e: React.MouseEvent<HTMLAnchorElement>) => void }) {
  const { locale, dict } = useI18n();
  const primary = [
    { label: dict.nav.newArrivals, to: href(locale, "/new-arrivals") },
    { label: dict.nav.shopAll, to: href(locale, "/shop") },
    ...categories.map((c) => ({ label: c.name[locale], to: href(locale, `/${c.slug}`) })),
  ];
  const secondary = [
    { label: dict.nav.ourStory, to: href(locale, "/about") },
    { label: dict.nav.experience, to: href(locale, "/experience") },
    { label: dict.nav.account, to: href(locale, "/account") },
    { label: dict.nav.wishlist, to: href(locale, "/wishlist") },
    { label: dict.footer.contact, to: href(locale, "/contact") },
    { label: dict.footer.sizeGuide, to: href(locale, "/size-guide") },
    { label: dict.footer.faqs, to: href(locale, "/faq") },
  ];
  return (
    <Drawer open={open} onClose={onClose} side="start" label={dict.nav.menu} closeLabel={dict.nav.close} widthClass="w-[86vw] max-w-sm"
      title={<Wordmark className="h-3.5 w-auto text-green" />}
      footer={<Link href={switchHref} hrefLang={otherLocale(locale)} onClick={(e) => { onSwitch?.(e); onClose(); }} className={locale === "en" ? "font-[system-ui] text-lg text-green" : "nav-link"}>{dict.nav.language}</Link>}
    >
      <nav>
        <p className="eyebrow mb-4">{dict.nav.dresses}</p>
        <ul className="space-y-4">
          {primary.map((l, i) => (
            <li key={l.to} className={open ? "animate-fade-up" : ""} style={{ animationDelay: `${0.1 + i * 0.05}s` }}>
              <Link href={l.to} onClick={onClose} className="font-display text-2xl text-green">{l.label}</Link>
            </li>
          ))}
        </ul>
        <div className="my-8 h-px bg-gold/50" />
        <ul className="space-y-3.5">
          {secondary.map((l) => <li key={l.to}><Link href={l.to} onClick={onClose} className="nav-link block py-2">{l.label}</Link></li>)}
        </ul>
      </nav>
    </Drawer>
  );
}
