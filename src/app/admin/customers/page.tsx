import Link from "next/link";
import { requireAdmin } from "@/features/admin/session";
import { getProvider } from "@/services/data/provider";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { PageTitle, Table, Td, money, when } from "@/features/admin/components/primitives";

export default async function AdminCustomers({ searchParams }: { searchParams: Promise<{ q?: string; email?: string }> }) {
  const session = await requireAdmin("customers.view");
  const { q, email } = await searchParams;
  const provider = await getProvider();
  const customers = await provider.listCustomers(q);
  const history = email ? await provider.getCustomerOrders(email) : [];
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Relationships" title="Customers" />
      <form className="mb-5 flex gap-3"><input name="q" defaultValue={q} placeholder="Search by name, email or phone" className="field max-w-sm" /><button className="btn-outline">Search</button></form>
      <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
        {customers.length === 0 ? <p className="text-sm text-stone">No customers yet. Customers appear once orders are placed.</p> : (
          <Table head={["Customer", "Orders", "Total spent", "Last order", "Language"]}>
            {customers.map((c) => (
              <tr key={c.id} className="hover:bg-ivory-deep/40">
                <Td><Link href={`/admin/customers?email=${encodeURIComponent(c.email)}`} className="text-green hover:underline">{c.fullName}</Link><br /><span className="text-xs text-stone">{c.email} · {c.phone}</span></Td>
                <Td className="font-latin">{c.ordersCount}</Td>
                <Td className="font-latin">{money(c.totalSpent)}</Td>
                <Td className="text-xs text-stone">{c.lastOrderAt ? when(c.lastOrderAt) : "—"}</Td>
                <Td>{c.locale.toUpperCase()}</Td>
              </tr>
            ))}
          </Table>
        )}
        {email && (
          <div className="border border-line bg-white/60 p-6">
            <h2 className="font-display text-lg text-green">Order history — {email}</h2>
            <ul className="mt-4 divide-y divide-line text-sm">
              {history.map((o) => <li key={o.id} className="flex justify-between py-2"><Link href={`/admin/orders/${o.id}`} className="font-latin text-green hover:underline">{o.number}</Link><span className="text-xs text-stone">{o.status} · {money(o.total)} · {when(o.createdAt)}</span></li>)}
            </ul>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
