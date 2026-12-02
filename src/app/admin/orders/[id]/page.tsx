import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/features/admin/session";
import { getProvider } from "@/services/data/provider";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { Badge, Card, PageTitle, money, orderTone, when } from "@/features/admin/components/primitives";
import { OrderStatusForm } from "@/features/admin/components/OrderStatusForm";

export default async function AdminOrder({ params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdmin("orders.view");
  const { id } = await params;
  const provider = await getProvider();
  const order = await provider.getOrderById(id);
  if (!order) notFound();
  const [emails, movements] = await Promise.all([provider.listNotifications({ orderId: id, limit: 20 }), provider.listInventoryMovements({ orderId: id, limit: 50 })]);
  const a = order.shippingAddress;
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Order" title={order.number} action={
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={orderTone(order.status)}>{order.status}</Badge>
          <Badge tone={order.paymentStatus === "paid" ? "green" : order.paymentStatus === "failed" ? "bordeaux" : "neutral"}>{order.paymentStatus}</Badge>
          {order.isTest && <Badge tone="gold">test order</Badge>}
          <Link href={`/admin/orders/${order.id}/print`} className="btn-outline" target="_blank">Packing slip & invoice</Link>
        </div>
      } />
      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <Card title="Items">
            <ul className="divide-y divide-line">
              {order.items.map((it) => (
                <li key={it.id} className="flex items-center gap-4 py-3 text-sm">
                  <div className="relative h-16 w-12 overflow-hidden bg-ivory-deep">{it.image && <Image src={it.image} alt="" fill sizes="48px" className="object-cover" />}</div>
                  <div className="flex-1"><p className="font-display text-green">{it.name.en}</p><p className="text-xs text-stone">{it.sku} · {it.colorName.en} · Size {it.size} · × {it.quantity}</p></div>
                  <p className="font-latin">{money(it.lineTotal)}</p>
                </li>
              ))}
            </ul>
            <dl className="mt-4 space-y-1 border-t border-line pt-4 text-sm">
              <div className="flex justify-between"><dt className="text-stone">Subtotal</dt><dd className="font-latin">{money(order.subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-stone">Delivery ({order.shippingMethodName.en})</dt><dd className="font-latin">{money(order.shippingFee)}</dd></div>
              {order.discountAmount > 0 && <div className="flex justify-between"><dt className="text-stone">Discount {order.discount?.code ? `(${order.discount.code})` : ""}</dt><dd className="font-latin">− {money(order.discountAmount)}</dd></div>}
              <div className="flex justify-between font-display text-lg text-green"><dt>Total</dt><dd className="font-latin">{money(order.total)}</dd></div>
            </dl>
          </Card>
          <Card title="Timeline">
            <ol className="space-y-3 text-sm">
              {[...order.timeline].reverse().map((t, i) => (
                <li key={i} className="flex gap-4"><span className="w-36 shrink-0 text-xs text-stone">{when(t.at)}</span><span><Badge tone={orderTone(t.status)}>{t.status}</Badge>{t.note && <span className="ms-2 text-ink/80">{t.note}</span>}{t.by && <span className="ms-2 text-xs text-stone">· {t.by}</span>}</span></li>
              ))}
            </ol>
          </Card>
          <Card title="Emails">
            {emails.length === 0 ? <p className="text-sm text-stone">No email has been sent for this order yet.</p> : (
              <ul className="divide-y divide-line text-sm">
                {emails.map((e) => (
                  <li key={e.id} className="flex flex-wrap items-center gap-3 py-2">
                    <span className="w-36 shrink-0 text-xs text-stone">{when(e.createdAt)}</span>
                    <Badge tone={e.status === "sent" ? "green" : e.status === "failed" ? "bordeaux" : "neutral"}>{e.status}</Badge>
                    <span className="min-w-0 flex-1 truncate">{e.subject} <span className="text-xs text-stone">→ {e.to}</span></span>
                    {e.error && <span className="w-full text-xs text-bordeaux">{e.error}</span>}
                  </li>
                ))}
              </ul>
            )}
          </Card>
          {movements.length > 0 && (
            <Card title="Stock movements">
              <ul className="divide-y divide-line text-sm">
                {movements.map((m) => <li key={m.id} className="flex gap-4 py-2"><span className="w-36 shrink-0 text-xs text-stone">{when(m.createdAt)}</span><span className="font-latin">{m.delta > 0 ? "+" : ""}{m.delta}</span><span className="text-stone">{m.sku} · {m.reason}{m.balanceAfter !== null ? ` · now ${m.balanceAfter}` : ""}</span></li>)}
              </ul>
            </Card>
          )}
        </div>
        <div className="space-y-6">
          <Card title="Update"><OrderStatusForm order={order} /></Card>
          <Card title="Customer">
            <p className="text-sm text-green">{a.fullName}</p>
            <p className="text-sm"><a href={`mailto:${order.email}`} className="underline-offset-4 hover:underline">{order.email}</a></p>
            <p className="font-latin text-sm">{a.phone} · <a href={`https://wa.me/974${a.phone.replace(/\D/g, "").replace(/^974/, "")}`} target="_blank" rel="noopener noreferrer" className="text-green underline-offset-4 hover:underline">WhatsApp</a></p>
            <p className="mt-3 text-xs text-stone">Language: {order.locale.toUpperCase()} · <Link href={`/admin/customers?email=${encodeURIComponent(order.email)}`} className="underline-offset-4 hover:underline">Order history</Link></p>
          </Card>
          <Card title="Delivery">
            <address className="text-sm not-italic leading-relaxed">
              {a.building}, {a.street}<br />
              {a.area}{a.zone ? ` · Zone ${a.zone}` : ""}<br />
              {a.apartment && <>{a.apartment}<br /></>}
              Qatar
            </address>
            {a.notes && <p className="mt-3 text-xs text-stone">Notes: {a.notes}</p>}
            {(order.fulfilment.courier || order.fulfilment.trackingNumber) && (
              <dl className="mt-3 border-t border-line pt-3 text-xs">
                {order.fulfilment.courier && <div className="flex justify-between"><dt className="text-stone">Courier</dt><dd>{order.fulfilment.courier}</dd></div>}
                {order.fulfilment.trackingNumber && <div className="flex justify-between"><dt className="text-stone">Tracking</dt><dd className="font-latin">{order.fulfilment.trackingUrl ? <a href={order.fulfilment.trackingUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">{order.fulfilment.trackingNumber}</a> : order.fulfilment.trackingNumber}</dd></div>}
                {order.fulfilment.shippedAt && <div className="flex justify-between"><dt className="text-stone">Dispatched</dt><dd>{when(order.fulfilment.shippedAt)}</dd></div>}
                {order.fulfilment.deliveredAt && <div className="flex justify-between"><dt className="text-stone">Delivered</dt><dd>{when(order.fulfilment.deliveredAt)}</dd></div>}
              </dl>
            )}
            {order.giftNote && <p className="mt-3 border-t border-line pt-3 text-xs text-stone">Gift card message: <span className="text-green">“{order.giftNote}”</span></p>}
          </Card>
          <Card title="Payment">
            <p className="text-sm">{order.paymentMethod} · <Badge>{order.paymentStatus}</Badge></p>
            <p className="mt-2 text-xs text-stone">{order.paymentReference ? `Reference ${order.paymentReference}` : order.isTest ? "No provider reference (test checkout)." : "No provider reference yet."}</p>
            {order.refund && (order.refund.amount || order.refund.reference) && <p className="mt-2 text-xs text-stone">Refund: {order.refund.amount ? money(order.refund.amount) : ""} {order.refund.reference ? `· ${order.refund.reference}` : ""} {order.refund.at ? `· ${when(order.refund.at)}` : ""}</p>}
            {order.cancelReason && <p className="mt-2 text-xs text-bordeaux">Cancelled: {order.cancelReason}</p>}
          </Card>
        </div>
      </div>
    </AdminShell>
  );
}
