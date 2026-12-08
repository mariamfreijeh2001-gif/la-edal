"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Wordmark } from "@/components/brand/Logo";
import { BagIcon, HeartIcon, MenuIcon, SearchIcon, UserIcon, ChevronDown } from "@/components/icons";
import { useI18n } from "@/components/providers/I18nProvider";
import { href, otherLocale, stripLocale } from "@/lib/i18n/config";
import { useCart, selectCount } from "@/features/cart/store";
import { useOverlays } from "@/components/ui/overlays";
import { useWishlist } from "@/features/wishlist/store";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { Category } from "@/types/index";
import dynamic from "next/dynamic";

const MobileNav = dynamic(() => import("@/components/layout/MobileNav").then((m) => m.MobileNav), { ssr: false });
const SearchOverlay = dynamic(() => import("@/components/layout/SearchOverlay").then((m) => m.SearchOverlay), { ssr: false });

function Dropdown({ open, items }: { open: boolean; items: { label: string; to: string; sub?: boolean }[] }) {
  return (
    <div aria-hidden={!open} className={cn("absolute start-0 top-full min-w-[220px] border border-line bg-ivory p-5 transition-all duration-300 ease-[var(--ease-luxe)]", open ? "visible translate-y-0 opacity-100" : "invisible translate-y-1.5 opacity-0")}>
      <ul className="space-y-3">
        {items.map((i) => <li key={i.to} className={cn(i.sub && "ps-4")}><Link href={i.to} tabIndex={open ? 0 : -1} className="nav-link link-underline">{i.label}</Link></li>)}
      </ul>
    </div>
  );
}

export function Header({ categories }: { categories: Category[] }) {
  const { locale, dict } = useI18n();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const searchOpen = useOverlays((s) => s.searchOpen);
  const setSearchOpen = (v: boolean) => (v ? useOverlays.getState().openSearch() : useOverlays.getState().closeSearch());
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
  /** Keeps filters and search terms when switching language (the href stays clean for crawlers and no-JS). */
  const keepQuery = (e: React.MouseEvent<HTMLAnchorElement>) => { if (window.location.search) { e.preventDefault(); window.location.assign(switchHref + window.location.search); } };

  // The categories inside another (capes and sleeves, strapless gowns inside evening dresses) are indented under it.
  const categoryLinks = categories.map((c) => ({ label: c.name[locale], to: href(locale, `/${c.slug}`), sub: Boolean(c.parentSlug) }));
  const dressLinks = [{ label: dict.nav.shopAll, to: href(locale, "/shop") }, ...categoryLinks];
  const collectionLinks = [{ label: dict.nav.newArrivals, to: href(locale, "/new-arrivals") }, ...categoryLinks];

  const iconBtn = "relative inline-flex h-10 w-10 items-center justify-center text-green transition-colors hover:text-bordeaux";
  const badge = "absolute -end-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-bordeaux px-1 font-body text-[10px] leading-none text-ivory";

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-header border-b border-line bg-ivory",
        )}
      >
        <div className={cn("container-edel grid grid-cols-[1fr_auto_1fr] items-center transition-[height] duration-300", scrolled ? "h-14 lg:h-16" : "h-14 lg:h-[72px]")}>
          {/* Left: menu (mobile) / nav (desktop) */}
          <div className="flex items-center gap-2">
            <button type="button" aria-label={dict.nav.menu} className={cn(iconBtn, "lg:hidden -ms-2")} onClick={() => setMenuOpen(true)}>
              <MenuIcon className="h-6 w-6" />
            </button>
            <nav aria-label={dict.common.mainNavigation} className="hidden items-center gap-8 lg:flex">
              <Link href={href(locale, "/new-arrivals")} className="nav-link link-underline">{dict.nav.newArrivals}</Link>
              <div className="relative" onMouseEnter={() => setDressesOpen(true)} onMouseLeave={() => setDressesOpen(false)}>
                <span className="inline-flex items-center gap-1 py-4">
                  <Link href={href(locale, "/shop")} className="nav-link link-underline" onFocus={() => setDressesOpen(true)}>{dict.nav.dresses}</Link>
                  <button type="button" aria-label={`${dict.nav.dresses} ${dict.nav.menu}`} aria-expanded={dressesOpen} onClick={() => setDressesOpen((v) => !v)} className="inline-flex h-6 w-6 items-center justify-center text-green"><ChevronDown className="h-3.5 w-3.5" /></button>
                </span>
                <Dropdown open={dressesOpen} items={dressLinks} />
              </div>
              <div className="relative" onMouseEnter={() => setCollectionsOpen(true)} onMouseLeave={() => setCollectionsOpen(false)}>
                <span className="inline-flex items-center gap-1 py-4">
                  <Link href={href(locale, "/collections")} className="nav-link link-underline" onFocus={() => setCollectionsOpen(true)}>{dict.nav.collections}</Link>
                  <button type="button" aria-label={`${dict.nav.collections} ${dict.nav.menu}`} aria-expanded={collectionsOpen} onClick={() => setCollectionsOpen((v) => !v)} className="inline-flex h-6 w-6 items-center justify-center text-green"><ChevronDown className="h-3.5 w-3.5" /></button>
                </span>
                <Dropdown open={collectionsOpen} items={collectionLinks} />
              </div>
              <Link href={href(locale, "/about")} className="nav-link link-underline">{dict.nav.ourStory}</Link>
            </nav>
          </div>

          {/* Centre: the original wordmark */}
          <Link href={href(locale, "/")} aria-label="LA EDEL — home" className="flex justify-center text-green">
            <Wordmark className={cn("w-auto transition-[height] duration-300", scrolled ? "h-[13px] lg:h-[15px]" : "h-[14px] lg:h-[18px]")} />
          </Link>

          {/* Right: utilities */}
          <div className="flex items-center justify-end gap-0 sm:gap-1">
            <Link href={switchHref} hrefLang={otherLocale(locale)} aria-label={dict.nav.languageLabel} onClick={keepQuery} className={cn("hidden h-10 items-center px-2 text-[12px] text-green transition-colors hover:text-bordeaux sm:inline-flex", locale === "en" ? "font-[system-ui] text-[15px]" : "font-body uppercase tracking-[0.12em]")}>
              {dict.nav.language}
            </Link>
            <span className="caps-sm hidden h-10 items-center px-2 font-body text-stone lg:inline-flex" aria-label={dict.nav.currency}>{dict.nav.currency}</span>
            <button type="button" aria-label={dict.nav.search} className={iconBtn} onClick={() => setSearchOpen(true)}>
              <SearchIcon className="h-5 w-5" />
            </button>
            <Link href={href(locale, "/account")} aria-label={dict.nav.account} className={cn(iconBtn, "max-sm:hidden")}>
              <UserIcon className="h-5 w-5" />
            </Link>
            <Link href={href(locale, "/wishlist")} aria-label={dict.nav.wishlist} className={cn(iconBtn, "max-lg:hidden")}>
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

      {(menuOpen || menuEver) && <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} categories={categories} switchHref={switchHref} onSwitch={keepQuery} />}
      {(searchOpen || searchEver) && <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />}
    </>
  );
}
