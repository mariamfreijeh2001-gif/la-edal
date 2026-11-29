"use client";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { CloseIcon } from "@/components/icons";
import { Wordmark } from "@/components/brand/Logo";
import { useI18n } from "@/components/providers/I18nProvider";
import { href, otherLocale } from "@/lib/i18n/config";
import type { Category } from "@/lib/types";

export function MobileNav({ open, onClose, categories, switchHref }: { open: boolean; onClose: () => void; categories: Category[]; switchHref: string }) {
  const { locale, dict, dir } = useI18n();
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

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
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            aria-label={dict.nav.close}
            className="fixed inset-0 z-50 bg-green-deep/60 backdrop-blur-[2px]"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog" aria-modal="true" aria-label={dict.nav.menu}
            className="fixed inset-y-0 start-0 z-50 flex w-[86vw] max-w-sm flex-col bg-ivory"
            initial={{ x: dir === "rtl" ? "100%" : "-100%" }} animate={{ x: 0 }} exit={{ x: dir === "rtl" ? "100%" : "-100%" }}
            transition={{ type: "tween", duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex h-[72px] items-center justify-between border-b border-line px-6">
              <Wordmark className="h-3.5 w-auto text-green" />
              <button type="button" aria-label={dict.nav.close} onClick={onClose} className="-me-2 p-2 text-green"><CloseIcon className="h-6 w-6" /></button>
            </div>
            <nav className="flex-1 overflow-y-auto px-6 py-8">
              <p className="eyebrow mb-4">{dict.nav.dresses}</p>
              <ul className="space-y-4">
                {primary.map((l, i) => (
                  <motion.li key={l.to} initial={{ opacity: 0, x: dir === "rtl" ? 12 : -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + i * 0.05 }}>
                    <Link href={l.to} onClick={onClose} className="font-display text-2xl text-green">{l.label}</Link>
                  </motion.li>
                ))}
              </ul>
              <div className="my-8 h-px bg-gold/50" />
              <ul className="space-y-3.5">
                {secondary.map((l) => (
                  <li key={l.to}><Link href={l.to} onClick={onClose} className="nav-link">{l.label}</Link></li>
                ))}
              </ul>
            </nav>
            <div className="border-t border-line px-6 py-5">
              <Link href={switchHref} hrefLang={otherLocale(locale)} onClick={onClose} className={locale === "en" ? "font-arabic text-lg text-green" : "nav-link"}>
                {dict.nav.language}
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
