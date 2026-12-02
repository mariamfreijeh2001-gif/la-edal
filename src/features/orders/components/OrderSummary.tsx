import { getDictionary, L } from "@/lib/i18n";
import type { Locale } from "@/types/index";
import type { PublicOrder } from "@/features/orders/public";
import { LineItem, PriceSummary } from "@/components/commerce";
import { Price } from "@/components/ui/Typography";

const statusOrder = ["pending", "confirmed", "processing", "shipped", "delivered"] as const;

export function OrderSummary({ order, locale }: { order: PublicOrder; locale: Locale }) {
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
                    <p className={`mt-2 text-[10px] uppercase tracking-[0.12em] rtl:tracking-normal rtl:text-xs ${done ? "text-green" : "text-stone"}`}>{d.tracking.statuses[s]}</p>
                  </li>
                );
              })}
            </ol>
          )}
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5 text-xs text-stone sm:grid-cols-3">
            <div><dt className="uppercase tracking-[0.14em] rtl:tracking-normal">{d.tracking.placed}</dt><dd className="mt-1 text-green">{date(order.createdAt)}</dd></div>
            <div><dt className="uppercase tracking-[0.14em] rtl:tracking-normal">{d.tracking.updated}</dt><dd className="mt-1 text-green">{date(order.updatedAt)}</dd></div>
            <div><dt className="uppercase tracking-[0.14em] rtl:tracking-normal">{d.confirmation.payment}</dt><dd className="mt-1 text-green">{d.checkout[order.paymentMethod]}{order.isTest && <span className="ms-2 rounded-sm bg-gold/20 px-1.5 py-0.5 text-[10px] uppercase text-green">{d.confirmation.testBadge}</span>}</dd></div>
          </dl>
        </div>

        <ul className="mt-8 divide-y divide-line border-y border-line">
          {order.items.map((it) => (
            <LineItem key={it.id} locale={locale} image={it.image} name={it.name} colorName={it.colorName} size={it.size} sizeLabel={d.common.size} quantity={it.quantity} total={it.lineTotal} className="py-5" />
          ))}
        </ul>
      </div>

      <aside className="h-fit space-y-6">
        <div className="border border-line bg-white/50 p-6">
          <p className="eyebrow">{d.confirmation.deliveringTo}</p>
          <address className="mt-3 text-sm not-italic leading-relaxed text-ink/80">
            {order.shippingAddress.fullName}<br />
            {order.shippingAddress.building}, {order.shippingAddress.street}<br />
            {order.shippingAddress.area}{order.shippingAddress.zone ? ` · ${d.common.zone} ${order.shippingAddress.zone}` : ""}<br />
            <span className="font-latin">{order.shippingAddress.phone}</span><br />
            <span className="text-stone">{order.email}</span>
          </address>
          <p className="mt-3 text-xs text-stone">{L(order.shippingMethodName, locale)}</p>
        </div>
        {(order.fulfilment?.courier || order.fulfilment?.trackingNumber) && (
          <div className="border border-line bg-white/50 p-6">
            <p className="eyebrow">{d.tracking.courier}</p>
            <p className="mt-3 text-sm text-green">{order.fulfilment.courier}</p>
            {order.fulfilment.trackingNumber && <p className="mt-1 font-latin text-sm text-ink/80">{d.tracking.trackingNumber}: {order.fulfilment.trackingNumber}</p>}
            {order.fulfilment.trackingUrl && <a href={order.fulfilment.trackingUrl} target="_blank" rel="noopener noreferrer" className="link-underline caps-xs mt-3 inline-block text-green">{d.tracking.trackParcel}</a>}
          </div>
        )}
        {order.giftNote && (
          <div className="border border-gold/50 bg-white/50 p-6">
            <p className="eyebrow">{d.checkout.giftNote}</p>
            <p className="accent mt-3 text-lg text-green">“{order.giftNote}”</p>
          </div>
        )}
        <div className="border border-line bg-white/50 p-6">
          <PriceSummary locale={locale} subtotal={order.subtotal} shipping={order.shippingFee} total={order.total} labels={{ subtotal: d.common.subtotal, shipping: d.common.shipping, total: d.common.total, free: d.common.free }}>
            {order.discountAmount > 0 && <div className="flex justify-between"><dt className="text-stone">{d.common.discount}{order.discount?.code ? ` · ${order.discount.code}` : ""}</dt><dd><Price amount={-order.discountAmount} locale={locale} className="text-green" /></dd></div>}
          </PriceSummary>
        </div>
      </aside>
    </div>
  );
}
