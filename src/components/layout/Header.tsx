"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Wordmark } from "@/components/brand/Logo";
import { BagIcon, HeartIcon, MenuIcon, SearchIcon, UserIcon, ChevronDown } from "@/components/icons";
import { useI18n } from "@/components/providers/I18nProvider";
import { href, otherLocale, stripLocale } from "@/lib/i18n/config";
import { useCart, selectCount } from "@/lib/store/cart";
import { useWishlist } from "@/lib/store/wishlist";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { Category } from "@/lib/types";
import dynamic from "next/dynamic";

const MobileNav = dynamic(() => import("./MobileNav").then((m) => m.MobileNav), { ssr: false });
const SearchOverlay = dynamic(() => import("./SearchOverlay").then((m) => m.SearchOverlay), { ssr: false });

export function Header({ categories }: { categories: Category[] }) {
  const { locale, dict } = useI18n();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuEver, setMenuEver] = useState(false);
  const [searchEver, setSearchEver] = useState(false);
  const [dressesOpen, setDressesOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const count = useCart(selectCount);
  const hydrated = useCart((s) => s.hydrated);
  const openBag = useCart((s) => s.open);
  const wishCount = useWishlist((s) => s.ids.length);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); setSearchOpen(false); }, [pathname]);
  useEffect(() => { if (menuOpen) setMenuEver(true); }, [menuOpen]);
  useEffect(() => { if (searchOpen) setSearchEver(true); }, [searchOpen]);

  const switchHref = `/${otherLocale(locale)}${stripLocale(pathname) === "/" ? "" : stripLocale(pathname)}`;

  const dressLinks = [
    { label: dict.nav.shopAll, to: href(locale, "/shop") },
    ...categories.map((c) => ({ label: c.name[locale], to: href(locale, `/${c.slug}`) })),
  ];
  const collectionLinks = [
    { label: dict.nav.newArrivals, to: href(locale, "/new-arrivals") },
    ...categories.map((c) => ({ label: c.name[locale], to: href(locale, `/${c.slug}`) })),
    { label: dict.nav.experience, to: href(locale, "/experience") },
  ];

  const Dropdown = ({ open, items }: { open: boolean; items: { label: string; to: string }[] }) => (
    <div
      aria-hidden={!open}
      className={cn(
        "absolute start-0 top-full min-w-[220px] border border-line bg-ivory p-5 shadow-[0_20px_40px_-20px_rgba(31,63,52,0.35)] transition-all duration-300 ease-[var(--ease-luxe)]",
        open ? "visible translate-y-0 opacity-100" : "invisible translate-y-1.5 opacity-0",
      )}
    >
      <ul className="space-y-3">
        {items.map((i) => (
          <li key={i.to}><Link href={i.to} tabIndex={open ? 0 : -1} className="nav-link link-underline">{i.label}</Link></li>
        ))}
      </ul>
    </div>
  );

  const iconBtn = "relative inline-flex h-10 w-10 items-center justify-center text-green transition-colors hover:text-bordeaux";
  const badge = "absolute -end-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-bordeaux px-1 font-body text-[10px] leading-none text-ivory";

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 border-b border-line/80 bg-ivory/95 backdrop-blur transition-[padding,box-shadow] duration-500",
          scrolled ? "shadow-[0_12px_30px_-24px_rgba(31,63,52,0.5)]" : "",
        )}
      >
        <div className={cn("container-edel grid grid-cols-[1fr_auto_1fr] items-center transition-[height] duration-500", scrolled ? "h-16 lg:h-[72px]" : "h-[72px] lg:h-24")}>
          {/* Left: menu (mobile) / nav (desktop) */}
          <div className="flex items-center gap-2">
            <button type="button" aria-label={dict.nav.menu} className={cn(iconBtn, "lg:hidden -ms-2")} onClick={() => setMenuOpen(true)}>
              <MenuIcon className="h-6 w-6" />
            </button>
            <button type="button" aria-label={dict.nav.search} className={cn(iconBtn, "lg:hidden")} onClick={() => setSearchOpen(true)}>
              <SearchIcon className="h-5 w-5" />
            </button>
            <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
              <Link href={href(locale, "/new-arrivals")} className="nav-link link-underline">{dict.nav.newArrivals}</Link>
              <div className="relative" onMouseEnter={() => setDressesOpen(true)} onMouseLeave={() => setDressesOpen(false)}>
                <button type="button" className="nav-link inline-flex items-center gap-1 py-4" aria-expanded={dressesOpen} onClick={() => setDressesOpen((v) => !v)}>
                  {dict.nav.dresses}<ChevronDown className="h-3.5 w-3.5" />
                </button>
                <Dropdown open={dressesOpen} items={dressLinks} />
              </div>
              <div className="relative" onMouseEnter={() => setCollectionsOpen(true)} onMouseLeave={() => setCollectionsOpen(false)}>
                <button type="button" className="nav-link inline-flex items-center gap-1 py-4" aria-expanded={collectionsOpen} onClick={() => setCollectionsOpen((v) => !v)}>
                  {dict.nav.collections}<ChevronDown className="h-3.5 w-3.5" />
                </button>
                <Dropdown open={collectionsOpen} items={collectionLinks} />
              </div>
              <Link href={href(locale, "/about")} className="nav-link link-underline">{dict.nav.ourStory}</Link>
            </nav>
          </div>

          {/* Centre: the original wordmark */}
          <Link href={href(locale, "/")} aria-label="LA EDEL — home" className="text-green">
            <Wordmark className={cn("w-auto transition-[height] duration-500", scrolled ? "h-[15px] lg:h-4" : "h-4 lg:h-5")} />
          </Link>

          {/* Right: utilities */}
          <div className="flex items-center justify-end gap-0.5 sm:gap-1">
            <Link href={switchHref} hrefLang={otherLocale(locale)} aria-label={dict.nav.languageLabel} className={cn("hidden h-10 items-center px-2 text-[12px] text-green transition-colors hover:text-bordeaux sm:inline-flex", locale === "en" ? "font-arabic text-[15px]" : "font-body uppercase tracking-[0.18em]")}>
              {dict.nav.language}
            </Link>
            <span className="hidden h-10 items-center px-2 font-body text-[11px] uppercase tracking-[0.18em] text-stone md:inline-flex" aria-label="Currency">{dict.nav.currency}</span>
            <button type="button" aria-label={dict.nav.search} className={cn(iconBtn, "hidden lg:inline-flex")} onClick={() => setSearchOpen(true)}>
              <SearchIcon className="h-5 w-5" />
            </button>
            <Link href={href(locale, "/account")} aria-label={dict.nav.account} className={cn(iconBtn, "hidden sm:inline-flex")}>
              <UserIcon className="h-5 w-5" />
            </Link>
            <Link href={href(locale, "/wishlist")} aria-label={dict.nav.wishlist} className={iconBtn}>
              <HeartIcon className="h-5 w-5" />
              {hydrated && wishCount > 0 && <span className={badge}>{wishCount}</span>}
            </Link>
            <button type="button" aria-label={dict.nav.bag} className={cn(iconBtn, "-me-2")} onClick={openBag}>
              <BagIcon className="h-5 w-5" />
              {hydrated && count > 0 && <span className={badge}>{count}</span>}
            </button>
          </div>
        </div>
      </header>

      {(menuOpen || menuEver) && <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} categories={categories} switchHref={switchHref} />}
      {(searchOpen || searchEver) && <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />}
    </>
  );
}
