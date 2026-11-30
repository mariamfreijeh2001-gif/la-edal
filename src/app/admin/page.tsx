import Link from "next/link";
import { requireAdmin } from "@/features/admin/session";
import { getProvider } from "@/services/data/provider";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { Badge, Card, PageTitle, Stat, Table, Td, money, orderTone, when } from "@/features/admin/components/primitives";

export default async function AdminDashboard() {
  const session = await requireAdmin();
  const provider = await getProvider();
  const stats = await provider.getAdminStats();
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Overview" title="Dashboard" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Total orders" value={stats.totalOrders} />
        <Stat label="Total sales" value={money(stats.totalSales)} tone="gold" hint="Excludes cancelled and refunded" />
        <Stat label="Pending orders" value={stats.pendingOrders} tone="bordeaux" hint="Received, confirmed or in preparation" />
        <Stat label="Completed orders" value={stats.completedOrders} hint="Delivered" />
      </div>
      <div className="mt-8 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Card title="Recent orders">
          {stats.recentOrders.length === 0 ? <p className="text-sm text-stone">No orders yet. Place a test order from the storefront.</p> : (
            <Table head={["Order", "Customer", "Total", "Status", "Placed"]}>
              {stats.recentOrders.map((o) => (
                <tr key={o.id} className="hover:bg-ivory-deep/40">
                  <Td><Link href={`/admin/orders/${o.id}`} className="font-latin text-green underline-offset-4 hover:underline">{o.number}</Link>{o.isTest && <Badge tone="gold">test</Badge>}</Td>
                  <Td>{o.shippingAddress.fullName}<br /><span className="text-xs text-stone">{o.email}</span></Td>
                  <Td className="font-latin">{money(o.total)}</Td>
                  <Td><Badge tone={orderTone(o.status)}>{o.status}</Badge></Td>
                  <Td className="text-xs text-stone">{when(o.createdAt)}</Td>
                </tr>
              ))}
            </Table>
          )}
        </Card>
        <div className="space-y-6">
          <Card title="Inventory alerts">
            {stats.lowStockVariants.length === 0 ? <p className="text-sm text-stone">All variants above the low-stock threshold.</p> : (
              <ul className="divide-y divide-line text-sm">
                {stats.lowStockVariants.map((v) => (
                  <li key={v.sku} className="flex items-center justify-between py-2"><span>{v.product.en} <span className="text-stone">· {v.size}</span></span><Badge tone={v.stock === 0 ? "bordeaux" : "gold"}>{v.stock} left</Badge></li>
                ))}
              </ul>
            )}
          </Card>
          <Card title="Recent activity">
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between"><span className="text-stone">Newsletter subscribers</span><span className="font-latin text-green">{stats.subscribers}</span></li>
              {stats.recentEnquiries.map((e) => (
                <li key={e.id} className="border-t border-line pt-3"><Link href="/admin/enquiries" className="text-green hover:underline">{e.subject}</Link><p className="text-xs text-stone">{e.fullName} · {when(e.createdAt)}</p></li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </AdminShell>
  );
}
