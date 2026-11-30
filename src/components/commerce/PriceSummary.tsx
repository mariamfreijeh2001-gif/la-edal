import type { ReactNode } from "react";
import { Price } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/index";

export interface PriceSummaryProps {
  locale: Locale;
  subtotal: number;
  /** Delivery fee; `null` renders `shippingNote` instead (calculated later). */
  shipping: number | null;
  shippingNote?: string;
  total: number;
  labels: { subtotal: string; shipping: string; total: string; free: string };
  className?: string;
  children?: ReactNode;
}

/** Subtotal / delivery / gold rule / total. Shared by bag, checkout and order summaries. */
export function PriceSummary({ locale, subtotal, shipping, shippingNote, total, labels, className, children }: PriceSummaryProps) {
  return (
    <div className={className}>
      <dl className="space-y-2 text-sm">
        <div className="flex justify-between"><dt className="text-stone">{labels.subtotal}</dt><dd><Price amount={subtotal} locale={locale} className="text-green" /></dd></div>
        <div className="flex justify-between">
          <dt className="text-stone">{labels.shipping}</dt>
          <dd className={cn(shipping === null && "text-stone")}>{shipping === null ? shippingNote : shipping === 0 ? labels.free : <Price amount={shipping} locale={locale} />}</dd>
        </div>
        {children}
      </dl>
      <div className="my-5 h-px bg-gold/50" />
      <div className="flex items-baseline justify-between">
        <span className="caps-sm text-green">{labels.total}</span>
        <Price amount={total} locale={locale} className="text-2xl text-green" />
      </div>
    </div>
  );
}
