"use client";
import { HeartIcon } from "@/components/icons";
import { useI18n } from "@/components/providers/I18nProvider";
import { useWishlist } from "@/features/wishlist/store";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/Toast";

export function WishlistButton({ productId, className, labelled = false }: { productId: string; className?: string; labelled?: boolean }) {
  const { dict } = useI18n();
  const ids = useWishlist((s) => s.ids);
  const hydrated = useWishlist((s) => s.hydrated);
  const toggle = useWishlist((s) => s.toggle);
  const toast = useToast((s) => s.push);
  const active = hydrated && ids.includes(productId);
  const label = active ? dict.common.removeFromWishlist : dict.common.addToWishlist;
  return (
    <button
      type="button" aria-label={label} aria-pressed={active} title={label}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggle(productId); toast(active ? dict.common.removedFromWishlist : dict.common.savedToWishlist, "info"); }}
      className={cn("inline-flex items-center gap-2 transition-colors", active ? "text-bordeaux" : "text-green hover:text-bordeaux", className)}
    >
      <HeartIcon className="h-5 w-5" filled={active} />
      {labelled && <span className="text-[11px] uppercase tracking-[0.18em] [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-sm">{label}</span>}
    </button>
  );
}
