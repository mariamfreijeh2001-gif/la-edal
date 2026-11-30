"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BagIcon, HeartIcon, HomeIcon, SearchIcon, ShopIcon } from "@/components/icons";
import { useI18n } from "@/components/providers/I18nProvider";
import { href, stripLocale } from "@/lib/i18n/config";
import { useCart, selectCount } from "@/features/cart/store";
import { useWishlist } from "@/features/wishlist/store";
import { useOverlays } from "@/components/ui/overlays";
import { cn } from "@/lib/utils";

/**
 * Phone tab bar: the five things a customer does with one thumb. Fixed to the
 * bottom with the safe-area inset, hidden from `lg` up where the header carries
 * the same actions, and hidden on the checkout so nothing competes with the
 * sticky "Place order" bar.
 */
export function TabBar() {
  const { locale, dict } = useI18n();
  const pathname = usePathname();
  const path = stripLocale(pathname);
  const bagCount = useCart(selectCount);
  const hydrated = useCart((s) => s.hydrated);
  const wishCount = useWishlist((s) => s.ids.length);
  const openBag = useCart((s) => s.open);
  const openSearch = useOverlays((s) => s.openSearch);
  if (path.startsWith("/checkout") || path.startsWith("/order-confirmation")) return null;

  const item = "flex h-14 flex-1 flex-col items-center justify-center gap-1 text-[10px] uppercase tracking-[0.12em] transition-colors rtl:normal-case rtl:tracking-normal rtl:text-[12px]";
  const on = "text-green";
  const off = "text-stone";
  const tone = (active: boolean) => (active ? on : off);
  const isShop = /^\/(shop|new-arrivals|evening-dresses|occasion-dresses|everyday-elegance|products)/.test(path);
  const badge = "absolute -end-1.5 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-bordeaux px-1 font-latin text-[10px] leading-none text-ivory";
  return (
    <nav aria-label={dict.nav.menu} className="fixed inset-x-0 bottom-0 z-header border-t border-line bg-ivory/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm lg:hidden">
      <ul className="flex">
        <li className="flex-1"><Link href={href(locale, "/")} className={cn(item, tone(path === "/"))} aria-current={path === "/" ? "page" : undefined}><HomeIcon className="h-5 w-5" />{dict.nav.home}</Link></li>
        <li className="flex-1"><Link href={href(locale, "/shop")} className={cn(item, tone(isShop))} aria-current={isShop ? "page" : undefined}><ShopIcon className="h-5 w-5" />{dict.nav.shop}</Link></li>
        <li className="flex-1"><button type="button" onClick={openSearch} className={cn(item, off, "w-full")}><SearchIcon className="h-5 w-5" />{dict.nav.search}</button></li>
        <li className="flex-1"><Link href={href(locale, "/wishlist")} className={cn(item, tone(path === "/wishlist"))} aria-current={path === "/wishlist" ? "page" : undefined}><span className="relative"><HeartIcon className="h-5 w-5" />{hydrated && wishCount > 0 && <span className={badge}>{wishCount}</span>}</span>{dict.nav.wishlist}</Link></li>
        <li className="flex-1"><button type="button" onClick={openBag} className={cn(item, off, "w-full")}><span className="relative"><BagIcon className="h-5 w-5" />{hydrated && bagCount > 0 && <span className={badge}>{bagCount}</span>}</span>{dict.nav.bagShort}</button></li>
      </ul>
    </nav>
  );
}
