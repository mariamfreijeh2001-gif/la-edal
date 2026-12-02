import Link from "next/link";
import { requireAdmin } from "@/features/admin/session";
import { getProvider } from "@/services/data/provider";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { Badge, Card, PageTitle, Stat, Table, Td, money, orderTone, when } from "@/features/admin/components/primitives";
import { isEmailConfigured } from "@/services/email/resend";

export default async function AdminDashboard({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  const session = await requireAdmin("dashboard.view");
  const { denied } = await searchParams;
  const provider = await getProvider();
  const [stats, settings] = await Promise.all([provider.getAdminStats(), provider.getSettings()]);
  const todo: Array<[string, number, string]> = [
    ["Orders to confirm", stats.toConfirm, "/admin/orders?status=pending"],
    ["Orders to dispatch", stats.toDispatch, "/admin/orders?status=confirmed"],
    ["New enquiries", stats.newEnquiries, "/admin/enquiries"],
    ["Sizes out of stock", stats.outOfStock, "/admin/inventory?filter=out"],
    ["Sizes running low", stats.lowStockVariants.length, "/admin/inventory?filter=low"],
  ];
  const warnings: string[] = [];
  if (!isEmailConfigured()) warnings.push("Email is not configured: RESEND_API_KEY is missing, so no order or enquiry emails go out (they are logged as skipped).");
  else if (!settings.notifications.fromEmail) warnings.push("Email has no sender address yet: set it under Settings → Notifications.");
  if (!settings.notifications.orderRecipients.length) warnings.push("No one receives new-order emails yet: add recipients under Settings → Notifications.");
  if (settings.paymentMethods.every((m) => !m.live)) warnings.push("Every payment method is in test mode: orders are created as test orders and no payment is taken.");
  if (provider.name === "demo") warnings.push("Demo data: orders and changes are kept in a local file. Connect Supabase for the live database.");
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Overview" title="Dashboard" />
      {denied && <p role="alert" className="mb-6 border border-bordeaux/40 bg-bordeaux/5 px-4 py-3 text-sm text-bordeaux">Your role does not include that page.</p>}
      {warnings.length > 0 && (
        <ul className="mb-8 space-y-2">{warnings.map((w) => <li key={w} className="border border-gold/50 bg-gold/10 px-4 py-2.5 text-xs text-green">{w}</li>)}</ul>
      )}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Sales, last 7 days" value={money(stats.sales7d)} hint={`${stats.orders7d} orders`} />
        <Stat label="Sales, last 30 days" value={money(stats.sales30d)} hint={`${stats.orders30d} orders`} tone="gold" />
        <Stat label="Open orders" value={stats.pendingOrders} hint="received, confirmed or being prepared" tone="bordeaux" />
        <Stat label="All-time sales" value={money(stats.totalSales)} hint={`${stats.totalOrders} orders, test orders excluded from sales`} />
      </div>
      <div className="mt-8 grid gap-6 xl:grid-cols-[1fr_1.6fr]">
        <Card title="Needs a hand">
          <ul className="divide-y divide-line text-sm">
            {todo.map(([label, n, href]) => (
              <li key={label} className="flex items-center justify-between py-2.5"><Link href={href} className="text-green underline-offset-4 hover:underline">{label}</Link><span className={`font-latin text-lg ${n > 0 ? "text-bordeaux" : "text-stone"}`}>{n}</span></li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-stone">{stats.subscribers} newsletter subscribers · <Link href="/admin/reports" className="underline-offset-4 hover:underline">Reports</Link></p>
        </Card>
        <Card title="Recent orders">
          <Table head={["Order", "Customer", "Total", "Status", "Placed"]}>
            {stats.recentOrders.map((o) => (
              <tr key={o.id}>
                <Td><Link href={`/admin/orders/${o.id}`} className="font-latin text-green hover:underline">{o.number}</Link>{o.isTest && <Badge tone="gold">test</Badge>}</Td>
                <Td>{o.shippingAddress.fullName}</Td>
                <Td className="font-latin">{money(o.total)}</Td>
                <Td><Badge tone={orderTone(o.status)}>{o.status}</Badge></Td>
                <Td className="text-xs text-stone">{when(o.createdAt)}</Td>
              </tr>
            ))}
            {stats.recentOrders.length === 0 && <tr><Td colSpan={5} className="text-stone">No orders yet.</Td></tr>}
          </Table>
        </Card>
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card title="Low stock">
          {stats.lowStockVariants.length === 0 ? <p className="text-sm text-stone">Every size is above the low-stock threshold ({settings.inventory.lowStockThreshold}).</p> : (
            <ul className="divide-y divide-line text-sm">{stats.lowStockVariants.map((v) => <li key={v.sku} className="flex justify-between py-2"><span>{v.product.en} · {v.size}</span><span className={`font-latin ${v.stock === 0 ? "text-bordeaux" : "text-green"}`}>{v.stock}</span></li>)}</ul>
          )}
          <Link href="/admin/inventory" className="mt-4 inline-block text-xs text-green underline-offset-4 hover:underline">Open inventory</Link>
        </Card>
        <Card title="Recent enquiries">
          {stats.recentEnquiries.length === 0 ? <p className="text-sm text-stone">No enquiries yet.</p> : (
            <ul className="divide-y divide-line text-sm">{stats.recentEnquiries.map((e) => <li key={e.id} className="py-2"><div className="flex justify-between"><span className="text-green">{e.subject}</span><Badge tone={e.status === "new" ? "gold" : "neutral"}>{e.status}</Badge></div><p className="text-xs text-stone">{e.fullName} · {when(e.createdAt)}</p></li>)}</ul>
          )}
        </Card>
      </div>
    </AdminShell>
  );
}
