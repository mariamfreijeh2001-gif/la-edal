import Link from "next/link";
import { requireAdmin } from "@/features/admin/session";
import { getProvider } from "@/services/data/provider";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { Badge, PageTitle, Table, Td, money, orderTone, when } from "@/features/admin/components/primitives";
import { ORDER_STATUSES, type OrderStatus } from "@/types/index";

const statuses: Array<OrderStatus | "all"> = ["all", "pending", "confirmed", "processing", "shipped", "delivered", "cancelled", "refunded"];

export default async function AdminOrders({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
  const session = await requireAdmin();
  const { q, status } = await searchParams;
  const provider = await getProvider();
  const statusFilter: OrderStatus | "all" = ORDER_STATUSES.includes(status as OrderStatus) ? (status as OrderStatus) : "all";
  const orders = await provider.listOrders({ query: q, status: statusFilter });
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Sales" title="Orders" />
      <form className="mb-5 flex flex-wrap gap-3">
        <input name="q" defaultValue={q} placeholder="Order number, email, name or phone" className="field max-w-sm" />
        <select name="status" defaultValue={status ?? "all"} className="field max-w-[180px]">{statuses.map((s) => <option key={s} value={s}>{s}</option>)}</select>
        <button className="btn-outline">Filter</button>
      </form>
      {orders.length === 0 ? <p className="text-sm text-stone">No orders match.</p> : (
        <Table head={["Order", "Customer", "Items", "Total", "Payment", "Status", "Placed"]}>
          {orders.map((o) => (
            <tr key={o.id} className="hover:bg-ivory-deep/40">
              <Td><Link href={`/admin/orders/${o.id}`} className="font-latin text-green underline-offset-4 hover:underline">{o.number}</Link> {o.isTest && <Badge tone="gold">test</Badge>}</Td>
              <Td>{o.shippingAddress.fullName}<br /><span className="text-xs text-stone">{o.email} · {o.shippingAddress.phone}</span></Td>
              <Td className="font-latin">{o.items.reduce((s, i) => s + i.quantity, 0)}</Td>
              <Td className="font-latin">{money(o.total)}</Td>
              <Td className="text-xs">{o.paymentMethod} · <Badge>{o.paymentStatus}</Badge></Td>
              <Td><Badge tone={orderTone(o.status)}>{o.status}</Badge></Td>
              <Td className="text-xs text-stone">{when(o.createdAt)}</Td>
            </tr>
          ))}
        </Table>
      )}
    </AdminShell>
  );
}
