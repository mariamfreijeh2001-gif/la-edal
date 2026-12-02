import Link from "next/link";
import { requireAdmin } from "@/features/admin/session";
import { getProvider } from "@/services/data/provider";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { Card, PageTitle, Stat, Table, Td, money } from "@/features/admin/components/primitives";
import { ORDER_STATUSES } from "@/types/index";

const PRESETS: Array<[string, string, number]> = [["today", "Today", 1], ["7d", "7 days", 7], ["30d", "30 days", 30], ["90d", "90 days", 90], ["365d", "12 months", 365]];

function rangeFor(period: string, from?: string, to?: string) {
  const end = new Date(); end.setUTCHours(0, 0, 0, 0); end.setUTCDate(end.getUTCDate() + 1);
  if (period === "custom" && from && to) {
    const f = new Date(from), t = new Date(to);
    if (!Number.isNaN(f.getTime()) && !Number.isNaN(t.getTime()) && f < t) { t.setUTCDate(t.getUTCDate() + 1); return { from: f.toISOString(), to: t.toISOString() }; }
  }
  const days = PRESETS.find(([k]) => k === period)?.[2] ?? 30;
  const start = new Date(end); start.setUTCDate(start.getUTCDate() - days);
  return { from: start.toISOString(), to: end.toISOString() };
}

/** Sales and stock for a period: the numbers, a bar a day, the best sellers and the exports. */
export default async function AdminReports({ searchParams }: { searchParams: Promise<{ period?: string; from?: string; to?: string }> }) {
  const session = await requireAdmin("reports.view");
  const { period = "30d", from, to } = await searchParams;
  const provider = await getProvider();
  const range = rangeFor(period, from, to);
  const r = await provider.getSalesReport(range);
  const max = Math.max(1, ...r.byDay.map((d) => d.revenue));
  const day = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
  const exportHref = `/admin/export/orders?${new URLSearchParams({ from: range.from, to: range.to, test: "hide" }).toString()}`;
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Business" title="Reports" action={<div className="flex gap-2"><Link href={exportHref} prefetch={false} className="btn-outline">Orders CSV</Link><Link href="/admin/export/products" prefetch={false} className="btn-outline">Stock CSV</Link></div>} />
      <form className="mb-6 flex flex-wrap items-end gap-3">
        <div className="flex gap-1">{PRESETS.map(([k, label]) => <Link key={k} href={`/admin/reports?period=${k}`} className={`border px-3 py-2 text-xs uppercase tracking-[0.14em] ${period === k ? "border-green bg-green text-ivory" : "border-line text-green"}`}>{label}</Link>)}</div>
        <input type="hidden" name="period" value="custom" />
        <div><label className="field-label" htmlFor="from">From</label><input id="from" name="from" type="date" defaultValue={from ?? range.from.slice(0, 10)} className="field py-2" /></div>
        <div><label className="field-label" htmlFor="to">To</label><input id="to" name="to" type="date" defaultValue={to ?? new Date(new Date(range.to).getTime() - 1).toISOString().slice(0, 10)} className="field py-2" /></div>
        <button className="btn-outline">Apply</button>
      </form>
      <p className="mb-4 text-xs text-stone">{day(range.from)} to {day(new Date(new Date(range.to).getTime() - 1).toISOString())}. Sales exclude test, cancelled and refunded orders.</p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Net sales" value={money(r.revenue)} hint={`${r.discounts > 0 ? `after ${money(r.discounts)} in discounts` : "no discounts"}`} />
        <Stat label="Orders" value={r.orders} hint={`${r.itemsSold} dresses sold`} tone="gold" />
        <Stat label="Average order" value={money(r.averageOrderValue)} />
        <Stat label="Customers" value={r.newCustomers + r.returningCustomers} hint={`${r.newCustomers} new · ${r.returningCustomers} returning`} tone="bordeaux" />
      </div>
      <Card title="Sales by day" className="mt-6">
        <svg viewBox={`0 0 ${Math.max(r.byDay.length, 1) * 14} 120`} className="h-40 w-full" preserveAspectRatio="none" role="img" aria-label="Sales by day">
          {r.byDay.map((d, i) => (
            <g key={d.day}>
              <rect x={i * 14 + 2} y={110 - (d.revenue / max) * 100} width={10} height={(d.revenue / max) * 100} fill={d.revenue > 0 ? "#1F3F34" : "#E6DFD2"} />
              <title>{`${d.day}: ${d.orders} orders, ${money(d.revenue)}`}</title>
            </g>
          ))}
          <line x1="0" y1="110" x2={Math.max(r.byDay.length, 1) * 14} y2="110" stroke="#C2A062" strokeWidth="0.5" />
        </svg>
        <div className="mt-1 flex justify-between text-[10px] text-stone"><span>{r.byDay[0] ? day(r.byDay[0].day) : ""}</span><span>{r.byDay.at(-1) ? day(r.byDay.at(-1)!.day) : ""}</span></div>
      </Card>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card title="Best sellers">
          <Table head={["Dress", "Sold", "Sales"]}>
            {r.bestSellers.map((b) => <tr key={b.productId}><Td>{b.name.en}</Td><Td className="font-latin">{b.quantity}</Td><Td className="font-latin">{money(b.revenue)}</Td></tr>)}
            {r.bestSellers.length === 0 && <tr><Td colSpan={3} className="text-stone">No sales in this period.</Td></tr>}
          </Table>
        </Card>
        <Card title="Orders by status (real orders)">
          <ul className="grid grid-cols-2 gap-x-6 text-sm">{ORDER_STATUSES.map((s) => <li key={s} className="flex justify-between border-b border-line py-1.5"><span className="text-stone">{s}</span><span className="font-latin text-green">{r.byStatus[s]}</span></li>)}</ul>
          <p className="mt-3 text-xs text-stone">{r.testOrders} test orders in the period are not counted anywhere above.</p>
        </Card>
        <Card title="Inventory">
          <p className="text-sm"><span className="font-latin text-green">{r.inventoryUnits}</span> units in stock, worth <span className="font-latin text-green">{money(r.inventoryValue)}</span> at catalogue prices.</p>
          {r.lowStock.length > 0 && <ul className="mt-3 divide-y divide-line text-sm">{r.lowStock.slice(0, 15).map((v) => <li key={v.sku} className="flex justify-between py-1.5"><span>{v.product.en} · {v.colorSlug} · {v.size}</span><span className={`font-latin ${v.stock === 0 ? "text-bordeaux" : "text-gold"}`}>{v.stock}</span></li>)}</ul>}
        </Card>
      </div>
    </AdminShell>
  );
}
