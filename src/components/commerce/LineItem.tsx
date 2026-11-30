import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Price } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";
import type { Locale, Localized } from "@/types/index";

export interface LineItemProps {
  locale: Locale;
  image: string;
  name: Localized;
  colorName: Localized;
  colorHex?: string;
  size: string;
  sizeLabel: string;
  quantity: number;
  /** Line total (unit price × quantity). */
  total: number;
  /** Product link; omitted for read-only summaries. */
  href?: string;
  onNavigate?: () => void;
  /** Visual density: "sm" for drawers and summaries, "md" for the bag page. */
  density?: "sm" | "md";
  /** Row under the name: quantity stepper, remove link… */
  controls?: ReactNode;
  className?: string;
}

const thumb = { sm: "w-14", md: "w-28 sm:w-36" };
const sizes = { sm: "56px", md: "144px" };

/** One bag or order line: thumbnail · name · colour/size · total. Shared by the bag drawer, bag page, checkout and order summaries. */
export function LineItem({ locale, image, name, colorName, colorHex, size, sizeLabel, quantity, total, href, onNavigate, density = "sm", controls, className }: LineItemProps) {
  const picture = <Image src={image} alt={name[locale]} fill sizes={sizes[density]} className="object-cover" />;
  const frame = cn("relative block aspect-[3/4] shrink-0 overflow-hidden bg-ivory-deep", thumb[density]);
  return (
    <li className={cn("flex", density === "md" ? "gap-6 py-8 first:pt-0" : "gap-4 py-4", className)}>
      {href ? <Link href={href} onClick={onNavigate} className={frame}>{picture}</Link> : <div className={frame}>{picture}</div>}
      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div>
            {href ? <Link href={href} onClick={onNavigate} className={cn("font-display text-green hover:text-bordeaux", density === "md" ? "text-lg" : "text-base")}>{name[locale]}</Link>
              : <p className={cn("font-display text-green", density === "md" ? "text-lg" : "text-base")}>{name[locale]}</p>}
            <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-xs text-stone">
              {colorHex && <span className="inline-block h-2.5 w-2.5 rounded-full shadow-[0_0_0_1px_var(--color-line)]" style={{ backgroundColor: colorHex }} aria-hidden />}
              <span>{colorName[locale]}</span><span className="whitespace-nowrap">· {sizeLabel} <span className="font-latin">{size}</span></span><span className="whitespace-nowrap">· ×<span className="font-latin">{quantity}</span></span>
            </p>
          </div>
          <Price amount={total} locale={locale} className={cn("text-green", density === "md" ? "text-base" : "text-sm")} />
        </div>
        {controls && <div className="mt-auto flex items-center justify-between pt-3">{controls}</div>}
      </div>
    </li>
  );
}
