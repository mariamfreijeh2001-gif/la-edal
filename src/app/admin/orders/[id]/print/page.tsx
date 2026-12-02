import { notFound } from "next/navigation";
import { requireAdmin } from "@/features/admin/session";
import { getProvider } from "@/services/data/provider";
import { money, when } from "@/features/admin/components/primitives";

/**
 * A packing slip and an invoice on one printable page, in the house's plain
 * style: the slip for the box, the invoice for the customer. Print from the
 * browser (Ctrl/Cmd+P); the page breaks between the two.
 */
export default async function PrintOrder({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin("orders.view");
  const { id } = await params;
  const provider = await getProvider();
  const [order, settings] = await Promise.all([provider.getOrderById(id), provider.getSettings()]);
  if (!order) notFound();
  const a = order.shippingAddress;
  const b = settings.business;
  const Head = ({ title }: { title: string }) => (
    <header className="flex items-start justify-between border-b border-green pb-4">
      <div><p className="font-display text-2xl tracking-[0.3em] text-green">LA EDEL</p><p className="mt-1 text-xs text-stone">{b.legalName || b.tradeName}{b.addressLine ? ` · ${b.addressLine}` : ""}{b.city ? ` · ${b.city}` : ""}{b.crNumber ? ` · CR ${b.crNumber}` : ""}</p></div>
      <div className="text-end"><p className="text-[11px] uppercase tracking-[0.2em] text-stone">{title}</p><p className="font-display text-xl text-green">{order.number}</p><p className="text-xs text-stone">{when(order.createdAt)}</p></div>
    </header>
  );
  const Items = ({ prices }: { prices: boolean }) => (
    <table className="mt-6 w-full text-sm">
      <thead><tr className="border-b border-line text-[11px] uppercase tracking-[0.16em] text-stone"><th className="py-2 text-start font-normal">Item</th><th className="py-2 text-start font-normal">SKU</th><th className="py-2 text-start font-normal">Colour · size</th><th className="py-2 text-center font-normal">Qty</th>{prices && <th className="py-2 text-end font-normal">Amount</th>}</tr></thead>
      <tbody>{order.items.map((it) => <tr key={it.id} className="border-b border-line"><td className="py-2">{it.name.en}<br /><span className="font-arabic text-xs text-stone">{it.name.ar}</span></td><td className="py-2 font-latin text-xs">{it.sku}</td><td className="py-2 text-xs">{it.colorName.en} · {it.size}</td><td className="py-2 text-center font-latin">{it.quantity}</td>{prices && <td className="py-2 text-end font-latin">{money(it.lineTotal)}</td>}</tr>)}</tbody>
    </table>
  );
  return (
    <div className="mx-auto max-w-3xl bg-white px-8 py-10 text-ink print:px-0 print:py-0">
      <style>{`@media print { @page { margin: 16mm } .page-break { break-before: page } } body { background: #fff }`}</style>
      <section>
        <Head title="Packing slip" />
        <div className="mt-6 grid grid-cols-2 gap-8 text-sm">
          <div><p className="text-[11px] uppercase tracking-[0.16em] text-stone">Deliver to</p><p className="mt-1 text-green">{a.fullName}</p><p>{a.building}, {a.street}<br />{a.area}{a.zone ? ` · Zone ${a.zone}` : ""}{a.apartment ? `, ${a.apartment}` : ""}<br />Qatar</p><p className="mt-1 font-latin">{a.phone}</p></div>
          <div><p className="text-[11px] uppercase tracking-[0.16em] text-stone">Delivery</p><p className="mt-1">{order.shippingMethodName.en}</p>{order.fulfilment.courier && <p>{order.fulfilment.courier}{order.fulfilment.trackingNumber ? ` · ${order.fulfilment.trackingNumber}` : ""}</p>}<p className="mt-2 text-xs text-stone">Payment: {order.paymentMethod} · {order.paymentStatus}</p>{a.notes && <p className="mt-2 text-xs text-stone">Notes: {a.notes}</p>}</div>
        </div>
        <Items prices={false} />
        {order.giftNote && <div className="mt-6 border border-gold p-4 text-sm"><p className="text-[11px] uppercase tracking-[0.16em] text-stone">Handwrite on the card</p><p className="mt-2 font-display text-lg text-green">“{order.giftNote}”</p></div>}
        <p className="mt-8 text-xs text-stone">Checked by: ______________________  Packed on: ______________</p>
      </section>
      <section className="page-break mt-16 border-t border-line pt-10 print:mt-0 print:border-0 print:pt-0">
        <Head title={order.isTest ? "Invoice (test order)" : "Invoice"} />
        <div className="mt-6 grid grid-cols-2 gap-8 text-sm">
          <div><p className="text-[11px] uppercase tracking-[0.16em] text-stone">Billed to</p><p className="mt-1 text-green">{a.fullName}</p><p>{a.building}, {a.street}, {a.area}, Qatar</p><p className="text-stone">{order.email}</p></div>
          <div className="text-end"><p className="text-[11px] uppercase tracking-[0.16em] text-stone">Seller</p><p className="mt-1">{b.legalName || b.tradeName}</p>{b.vatNumber && <p className="text-xs text-stone">VAT {b.vatNumber}</p>}{b.email && <p className="text-xs text-stone">{b.email}</p>}</div>
        </div>
        <Items prices />
        <dl className="ms-auto mt-4 w-64 space-y-1 text-sm">
          <div className="flex justify-between"><dt className="text-stone">Subtotal</dt><dd className="font-latin">{money(order.subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-stone">Delivery</dt><dd className="font-latin">{money(order.shippingFee)}</dd></div>
          {order.discountAmount > 0 && <div className="flex justify-between"><dt className="text-stone">Discount {order.discount?.code ?? ""}</dt><dd className="font-latin">− {money(order.discountAmount)}</dd></div>}
          <div className="flex justify-between border-t border-green pt-2 font-display text-lg text-green"><dt>Total</dt><dd className="font-latin">{money(order.total)}</dd></div>
        </dl>
        <p className="mt-10 text-center text-xs text-stone">Thank you for choosing LA EDEL. · شكرًا لاختيارك لا إيدل</p>
      </section>
    </div>
  );
}
