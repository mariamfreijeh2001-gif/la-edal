"use client";
import Link from "next/link";
import { Drawer } from "@/components/ui/Drawer";
import { Wordmark } from "@/components/brand/Logo";
import { useI18n } from "@/components/providers/I18nProvider";
import { href, otherLocale } from "@/lib/i18n/config";
import type { Category } from "@/types/index";

/**
 * Phone menu: a quiet list. Shop links in the display face at 20 px, the
 * house links in small caps below a hairline, the language switch in the
 * footer. No staggered motion.
 */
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
    { label: dict.nav.wishlist, to: href(locale, "/wishlist") },
    { label: dict.nav.account, to: href(locale, "/account") },
    { label: dict.footer.sizeGuide, to: href(locale, "/size-guide") },
    { label: dict.footer.contact, to: href(locale, "/contact") },
    { label: dict.footer.faqs, to: href(locale, "/faq") },
  ];
  return (
    <Drawer open={open} onClose={onClose} side="start" label={dict.nav.menu} closeLabel={dict.nav.close} widthClass="w-[86vw] max-w-sm"
      title={<Wordmark className="h-3.5 w-auto text-green" />}
      footer={<Link href={switchHref} hrefLang={otherLocale(locale)} onClick={(e) => { onSwitch?.(e); onClose(); }} className={locale === "en" ? "font-[system-ui] text-base text-green" : "nav-link"}>{dict.nav.language}</Link>}
    >
      <nav>
        <ul className="divide-y divide-line border-b border-line">
          {primary.map((l) => (
            <li key={l.to}>
              <Link href={l.to} onClick={onClose} className="flex min-h-14 items-center font-display text-[18px] text-green">{l.label}</Link>
            </li>
          ))}
        </ul>
        <ul className="mt-6 space-y-1">
          {secondary.map((l) => <li key={l.to}><Link href={l.to} onClick={onClose} className="nav-link block py-2.5">{l.label}</Link></li>)}
        </ul>
      </nav>
    </Drawer>
  );
}
