import Link from "next/link";
import { ORDER_STATUSES } from "@/types/index";
import { requireAdmin } from "@/features/admin/session";
import { getProvider } from "@/services/data/provider";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { Badge, PageTitle, Table, Td, money, orderTone, when } from "@/features/admin/components/primitives";
import { can } from "@/features/admin/permissions";

export default async function AdminOrders({ searchParams }: { searchParams: Promise<{ status?: string; q?: string; pay?: string; test?: string }> }) {
  const session = await requireAdmin("orders.view");
  const { status = "all", q = "", pay = "", test = "" } = await searchParams;
  const provider = await getProvider();
  const orders = await provider.listOrders({
    status: (ORDER_STATUSES as readonly string[]).includes(status) ? (status as (typeof ORDER_STATUSES)[number]) : "all",
    query: q || undefined, paymentStatus: (pay || undefined) as never, includeTest: test === "hide" ? false : undefined, limit: 500,
  });
  const exportHref = `/admin/export/orders?${new URLSearchParams({ status, q, pay, test }).toString()}`;
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Sales" title="Orders" action={can(session.role, "orders.export") ? <Link href={exportHref} prefetch={false} className="btn-outline">Export CSV</Link> : undefined} />
      <form className="mb-5 flex flex-wrap items-end gap-3">
        <div><label className="field-label" htmlFor="status">Status</label><select id="status" name="status" defaultValue={status} className="field"><option value="all">All</option>{ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}</select></div>
        <div><label className="field-label" htmlFor="pay">Payment</label><select id="pay" name="pay" defaultValue={pay} className="field"><option value="">Any</option>{["unpaid", "paid", "test", "authorised", "refunded", "failed"].map((s) => <option key={s} value={s}>{s}</option>)}</select></div>
        <div><label className="field-label" htmlFor="test">Test orders</label><select id="test" name="test" defaultValue={test} className="field"><option value="">Show</option><option value="hide">Hide</option></select></div>
        <div className="min-w-[220px] flex-1"><label className="field-label" htmlFor="q">Search</label><input id="q" name="q" defaultValue={q} placeholder="Number, name, email, phone, tracking" className="field" /></div>
        <button className="btn-outline">Filter</button>
      </form>
      <p className="mb-3 text-xs text-stone">{orders.length} orders</p>
      <Table head={["Order", "Customer", "Items", "Total", "Payment", "Status", "Placed"]}>
        {orders.map((o) => (
          <tr key={o.id} className="hover:bg-ivory-deep/40">
            <Td><Link href={`/admin/orders/${o.id}`} className="font-latin text-green hover:underline">{o.number}</Link>{o.isTest && <Badge tone="gold">test</Badge>}</Td>
            <Td>{o.shippingAddress.fullName}<br /><span className="text-xs text-stone">{o.email}</span></Td>
            <Td className="font-latin">{o.items.reduce((n, i) => n + i.quantity, 0)}</Td>
            <Td className="font-latin">{money(o.total)}</Td>
            <Td className="text-xs">{o.paymentMethod} · <Badge tone={o.paymentStatus === "paid" ? "green" : o.paymentStatus === "failed" ? "bordeaux" : "neutral"}>{o.paymentStatus}</Badge></Td>
            <Td><Badge tone={orderTone(o.status)}>{o.status}</Badge></Td>
            <Td className="text-xs text-stone">{when(o.createdAt)}</Td>
          </tr>
        ))}
        {orders.length === 0 && <tr><Td className="text-stone" colSpan={7}>No orders match.</Td></tr>}
      </Table>
    </AdminShell>
  );
}
