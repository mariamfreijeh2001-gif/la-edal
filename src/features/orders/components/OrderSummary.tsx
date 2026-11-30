import Image from "next/image";
import { getDictionary, L } from "@/lib/i18n";
import type { Locale, Order } from "@/types/index";
import { formatPrice } from "@/lib/utils";

const statusOrder = ["pending", "confirmed", "processing", "shipped", "delivered"] as const;

export function OrderSummary({ order, locale }: { order: Order; locale: Locale }) {
  const d = getDictionary(locale);
  const idx = statusOrder.indexOf(order.status as (typeof statusOrder)[number]);
  const cancelled = order.status === "cancelled" || order.status === "refunded";
  const date = (iso: string) => new Date(iso).toLocaleDateString(locale === "ar" ? "ar-QA" : "en-QA", { year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
      <div>
        {/* Timeline */}
        <div className="border border-line bg-white/50 p-6">
          <p className="eyebrow">{d.tracking.status}</p>
          {cancelled ? (
            <p className="mt-3 font-display text-xl text-bordeaux">{d.tracking.statuses[order.status]}</p>
          ) : (
            <ol className="mt-5 grid grid-cols-5 gap-2">
              {statusOrder.map((s, i) => {
                const done = i <= idx;
                return (
                  <li key={s} className="relative text-center">
                    <div className={`mx-auto flex h-7 w-7 items-center justify-center rounded-full border ${done ? "border-green bg-green text-ivory" : "border-line text-stone"}`}>
                      <span className="font-latin text-[11px]">{i + 1}</span>
                    </div>
                    {i < statusOrder.length - 1 && <span className={`absolute start-[calc(50%+14px)] top-3.5 h-px w-[calc(100%-28px)] ${i < idx ? "bg-green" : "bg-line"}`} />}
                    <p className={`mt-2 text-[10px] uppercase tracking-[0.12em] [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-xs ${done ? "text-green" : "text-stone"}`}>{d.tracking.statuses[s]}</p>
                  </li>
                );
              })}
            </ol>
          )}
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5 text-xs text-stone sm:grid-cols-3">
            <div><dt className="uppercase tracking-[0.14em] [dir=rtl]_&:tracking-normal">{d.tracking.placed}</dt><dd className="mt-1 text-green">{date(order.createdAt)}</dd></div>
            <div><dt className="uppercase tracking-[0.14em] [dir=rtl]_&:tracking-normal">{d.tracking.updated}</dt><dd className="mt-1 text-green">{date(order.updatedAt)}</dd></div>
            <div><dt className="uppercase tracking-[0.14em] [dir=rtl]_&:tracking-normal">{d.confirmation.payment}</dt><dd className="mt-1 text-green">{d.checkout[order.paymentMethod]}{order.isTest && <span className="ms-2 rounded-sm bg-gold/20 px-1.5 py-0.5 text-[10px] uppercase text-green">{d.confirmation.testBadge}</span>}</dd></div>
          </dl>
        </div>

        <ul className="mt-8 divide-y divide-line border-y border-line">
          {order.items.map((it) => (
            <li key={it.id} className="flex gap-5 py-5">
              <div className="relative aspect-[3/4] w-16 shrink-0 overflow-hidden bg-ivory-deep"><Image src={it.image} alt="" fill sizes="64px" className="object-cover" /></div>
              <div className="flex-1">
                <p className="font-display text-base text-green">{L(it.name, locale)}</p>
                <p className="mt-1 text-xs text-stone">{L(it.colorName, locale)} · {d.common.size} {it.size} · ×<span className="font-latin">{it.quantity}</span></p>
              </div>
              <p className="font-latin text-sm text-green">{formatPrice(it.lineTotal, locale)}</p>
            </li>
          ))}
        </ul>
      </div>

      <aside className="h-fit space-y-6">
        <div className="border border-line bg-white/50 p-6">
          <p className="eyebrow">{d.confirmation.deliveringTo}</p>
          <address className="mt-3 text-sm not-italic leading-relaxed text-ink/80">
            {order.shippingAddress.fullName}<br />
            {order.shippingAddress.building}, {order.shippingAddress.street}<br />
            {order.shippingAddress.area}{order.shippingAddress.zone ? ` · Zone ${order.shippingAddress.zone}` : ""}<br />
            <span className="font-latin">{order.shippingAddress.phone}</span><br />
            <span className="text-stone">{order.email}</span>
          </address>
          <p className="mt-3 text-xs text-stone">{L(order.shippingMethodName, locale)}</p>
        </div>
        <div className="border border-line bg-white/50 p-6">
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-stone">{d.common.subtotal}</dt><dd className="font-latin">{formatPrice(order.subtotal, locale)}</dd></div>
            <div className="flex justify-between"><dt className="text-stone">{d.common.shipping}</dt><dd className="font-latin">{order.shippingFee === 0 ? d.common.free : formatPrice(order.shippingFee, locale)}</dd></div>
          </dl>
          <div className="my-4 h-px bg-gold/50" />
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] uppercase tracking-[0.2em] text-green [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-sm">{d.common.total}</span>
            <span className="font-latin text-2xl text-green">{formatPrice(order.total, locale)}</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
