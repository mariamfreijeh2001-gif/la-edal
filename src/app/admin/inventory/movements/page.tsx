import Link from "next/link";
import { requireAdmin } from "@/features/admin/session";
import { getProvider } from "@/services/data/provider";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { Badge, PageTitle, Table, Td, when } from "@/features/admin/components/primitives";

/** The stock ledger: every unit in or out, why, who, and the balance afterwards. */
export default async function InventoryMovements({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
  const session = await requireAdmin("inventory.view");
  const { product } = await searchParams;
  const provider = await getProvider();
  const movements = await provider.listInventoryMovements({ productId: product || undefined, limit: 300 });
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Stock" title="Stock movements" action={<Link href="/admin/inventory" className="btn-outline">Inventory</Link>} />
      <Table head={["When", "Dress", "Colour · size", "Change", "Balance", "Reason", "Order", "By"]}>
        {movements.map((m) => (
          <tr key={m.id}>
            <Td className="text-xs text-stone">{when(m.createdAt)}</Td>
            <Td>{m.productName.en}<br /><span className="font-latin text-xs text-stone">{m.sku}</span></Td>
            <Td className="text-xs">{m.colorSlug} · {m.size}</Td>
            <Td className={`font-latin ${m.delta < 0 ? "text-bordeaux" : "text-green"}`}>{m.delta > 0 ? "+" : ""}{m.delta}</Td>
            <Td className="font-latin">{m.balanceAfter ?? "—"}</Td>
            <Td><Badge tone={m.reason === "order" ? "neutral" : m.reason === "restock" || m.reason === "received" ? "green" : "gold"}>{m.reason}</Badge>{m.note && <span className="ms-2 text-xs text-stone">{m.note}</span>}</Td>
            <Td className="font-latin text-xs">{m.orderId ? <Link href={`/admin/orders/${m.orderId}`} className="text-green hover:underline">{m.orderNumber ?? "order"}</Link> : "—"}</Td>
            <Td className="text-xs text-stone">{m.actor ?? "system"}</Td>
          </tr>
        ))}
        {movements.length === 0 && <tr><Td colSpan={8} className="text-stone">No movements recorded yet.</Td></tr>}
      </Table>
    </AdminShell>
  );
}
