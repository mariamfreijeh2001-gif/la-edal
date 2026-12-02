import Link from "next/link";
import { requireAdmin } from "@/features/admin/session";
import { getProvider } from "@/services/data/provider";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { Badge, PageTitle, money } from "@/features/admin/components/primitives";
import { StockAdjustForm } from "@/features/admin/components/StockAdjustForm";
import { can } from "@/features/admin/permissions";

/**
 * Stock per dress, colour and size, with an adjustment line on each size.
 * Orders take stock off here automatically; cancellations put it back; every
 * change is a movement in the ledger (see the movements page).
 */
export default async function AdminInventory({ searchParams }: { searchParams: Promise<{ filter?: string; q?: string }> }) {
  const session = await requireAdmin("inventory.view");
  const { filter = "", q = "" } = await searchParams;
  const provider = await getProvider();
  const [products, settings] = await Promise.all([provider.listProducts({ includeInactive: true }), provider.getSettings()]);
  const low = settings.inventory.lowStockThreshold;
  let list = products.filter((p) => p.status !== "archived");
  if (q) { const s = q.toLowerCase(); list = list.filter((p) => p.name.en.toLowerCase().includes(s) || p.sku.toLowerCase().includes(s) || p.name.ar.includes(q)); }
  if (filter === "low") list = list.filter((p) => p.variants.some((v) => v.stock <= low));
  if (filter === "out") list = list.filter((p) => p.variants.some((v) => v.stock <= 0));
  const units = products.reduce((n, p) => n + p.variants.reduce((m, v) => m + v.stock, 0), 0);
  const value = products.reduce((n, p) => n + p.variants.reduce((m, v) => m + v.stock * p.price, 0), 0);
  const canAdjust = can(session.role, "inventory.adjust");
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Stock" title="Inventory" action={<div className="flex gap-2"><Link href="/admin/inventory/movements" className="btn-outline">Movements</Link><Link href="/admin/export/products" prefetch={false} className="btn-outline">Export CSV</Link></div>} />
      <p className="mb-5 text-sm text-stone"><span className="font-latin text-green">{units}</span> units in stock, worth <span className="font-latin text-green">{money(value)}</span> at catalogue prices. Low-stock threshold: {low} (Settings).</p>
      <form className="mb-6 flex flex-wrap items-end gap-3">
        <div><label className="field-label" htmlFor="filter">Show</label><select id="filter" name="filter" defaultValue={filter} className="field"><option value="">Everything</option><option value="low">Running low</option><option value="out">Out of stock</option></select></div>
        <div className="min-w-[220px] flex-1"><label className="field-label" htmlFor="q">Search</label><input id="q" name="q" defaultValue={q} placeholder="Name or SKU" className="field" /></div>
        <button className="btn-outline">Filter</button>
      </form>
      <div className="space-y-6">
        {list.map((p) => (
          <section key={p.id} className="border border-line bg-white/60">
            <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3">
              <div><Link href={`/admin/products/${p.id}`} className="font-display text-green hover:underline">{p.name.en}</Link> <span className="ms-2 font-latin text-xs text-stone">{p.sku}</span>{p.status !== "active" && <Badge>{p.status}</Badge>}</div>
              <span className="font-latin text-sm text-stone">{p.variants.reduce((n, v) => n + v.stock, 0)} units</span>
            </header>
            <table className="w-full text-sm">
              <tbody className="divide-y divide-line">
                {p.colorways.map((c) => p.variants.filter((v) => v.colorSlug === c.slug).map((v) => (
                  <tr key={v.id}>
                    <td className="w-48 px-5 py-2"><span className="inline-block h-3 w-3 rounded-full border border-line align-middle" style={{ backgroundColor: c.hex }} /> <span className="align-middle">{c.name.en}</span></td>
                    <td className="w-16 px-2 py-2 font-latin">{v.size}</td>
                    <td className="w-20 px-2 py-2"><span className={`font-latin text-base ${v.stock <= 0 ? "text-bordeaux" : v.stock <= low ? "text-gold" : "text-green"}`}>{v.stock}</span>{v.stock <= 0 ? <Badge tone="bordeaux">out</Badge> : v.stock <= low ? <Badge tone="gold">low</Badge> : null}</td>
                    <td className="px-2 py-2">{canAdjust ? <StockAdjustForm variantId={v.id} /> : <span className="font-latin text-xs text-stone">{v.sku}</span>}</td>
                  </tr>
                )))}
              </tbody>
            </table>
          </section>
        ))}
        {list.length === 0 && <p className="text-sm text-stone">Nothing matches.</p>}
      </div>
    </AdminShell>
  );
}
