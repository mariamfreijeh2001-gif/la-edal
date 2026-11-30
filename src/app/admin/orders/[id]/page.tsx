import Image from "next/image";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/features/admin/session";
import { getProvider } from "@/services/data/provider";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { Badge, Card, PageTitle, money, orderTone, when } from "@/features/admin/components/primitives";
import { SubmitButton } from "@/features/admin/components/SubmitButton";
import { updateOrderStatus } from "@/features/admin/actions";

const statuses = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled", "refunded"];
const payStatuses = ["", "unpaid", "test", "authorised", "paid", "refunded", "failed"];

export default async function AdminOrder({ params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdmin();
  const { id } = await params;
  const provider = await getProvider();
  const order = (await provider.listOrders()).find((o) => o.id === id);
  if (!order) notFound();
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Order" title={order.number} action={<div className="flex gap-2"><Badge tone={orderTone(order.status)}>{order.status}</Badge>{order.isTest && <Badge tone="gold">test order</Badge>}</div>} />
      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <div className="space-y-6">
          <Card title="Items">
            <ul className="divide-y divide-line">
              {order.items.map((it) => (
                <li key={it.id} className="flex items-center gap-4 py-3 text-sm">
                  <div className="relative h-16 w-12 overflow-hidden bg-ivory-deep"><Image src={it.image} alt="" fill sizes="48px" className="object-cover" /></div>
                  <div className="flex-1"><p className="font-display text-green">{it.name.en}</p><p className="text-xs text-stone">{it.sku} · {it.colorName.en} · Size {it.size} · × {it.quantity}</p></div>
                  <p className="font-latin">{money(it.lineTotal)}</p>
                </li>
              ))}
            </ul>
            <dl className="mt-4 space-y-1 border-t border-line pt-4 text-sm">
              <div className="flex justify-between"><dt className="text-stone">Subtotal</dt><dd className="font-latin">{money(order.subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-stone">Delivery ({order.shippingMethodName.en})</dt><dd className="font-latin">{money(order.shippingFee)}</dd></div>
              <div className="flex justify-between font-display text-lg text-green"><dt>Total</dt><dd className="font-latin">{money(order.total)}</dd></div>
            </dl>
          </Card>
          <Card title="Timeline">
            <ol className="space-y-3 text-sm">
              {[...order.timeline].reverse().map((t, i) => (
                <li key={i} className="flex gap-4"><span className="w-36 shrink-0 text-xs text-stone">{when(t.at)}</span><span><Badge tone={orderTone(t.status)}>{t.status}</Badge>{t.note && <span className="ms-2 text-ink/80">{t.note}</span>}</span></li>
              ))}
            </ol>
          </Card>
        </div>
        <div className="space-y-6">
          <Card title="Update status">
            <form action={updateOrderStatus} className="space-y-4">
              <input type="hidden" name="id" value={order.id} />
              <div><label className="field-label" htmlFor="status">Fulfilment status</label><select id="status" name="status" defaultValue={order.status} className="field">{statuses.map((s) => <option key={s} value={s}>{s}</option>)}</select></div>
              <div><label className="field-label" htmlFor="paymentStatus">Payment status</label><select id="paymentStatus" name="paymentStatus" defaultValue="" className="field">{payStatuses.map((s) => <option key={s} value={s}>{s || `keep (${order.paymentStatus})`}</option>)}</select></div>
              <div><label className="field-label" htmlFor="note">Internal note</label><textarea id="note" name="note" rows={3} className="field" placeholder="Cancellation reason, refund reference, courier tracking…" /></div>
              <SubmitButton>Save</SubmitButton>
            </form>
            <p className="mt-3 text-xs text-stone">Cancelling returns reserved stock to the catalogue.</p>
          </Card>
          <Card title="Customer">
            <p className="text-sm text-green">{order.shippingAddress.fullName}</p>
            <p className="text-sm">{order.email}</p>
            <p className="font-latin text-sm">{order.shippingAddress.phone}</p>
            <p className="mt-3 text-xs text-stone">Language: {order.locale.toUpperCase()}</p>
          </Card>
          <Card title="Delivery address">
            <address className="text-sm not-italic leading-relaxed">
              {order.shippingAddress.building}, {order.shippingAddress.street}<br />
              {order.shippingAddress.area}{order.shippingAddress.zone ? ` · Zone ${order.shippingAddress.zone}` : ""}<br />
              {order.shippingAddress.apartment && <>{order.shippingAddress.apartment}<br /></>}
              Qatar
            </address>
            {order.shippingAddress.notes && <p className="mt-3 text-xs text-stone">Notes: {order.shippingAddress.notes}</p>}
            {order.giftNote && <p className="mt-3 border-t border-line pt-3 text-xs text-stone">Gift card message: <span className="text-green">“{order.giftNote}”</span></p>}
          </Card>
          <Card title="Payment">
            <p className="text-sm">{order.paymentMethod} · <Badge>{order.paymentStatus}</Badge></p>
            <p className="mt-2 text-xs text-stone">{order.paymentReference ? `Reference ${order.paymentReference}` : "No provider reference (test checkout)."}</p>
          </Card>
        </div>
      </div>
    </AdminShell>
  );
}
