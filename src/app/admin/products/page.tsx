import Link from "next/link";
import Image from "next/image";
import { requireAdmin } from "@/features/admin/session";
import { getProvider } from "@/services/data/provider";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { Badge, LinkButton, PageTitle, Table, Td, money } from "@/features/admin/components/primitives";
import { setProductStatus } from "@/features/admin/actions";

export default async function AdminProducts({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const session = await requireAdmin("products.view");
  const { q } = await searchParams;
  const provider = await getProvider();
  let products = await provider.listProducts({ includeInactive: true });
  if (q) { const s = q.toLowerCase(); products = products.filter((p) => p.name.en.toLowerCase().includes(s) || p.sku.toLowerCase().includes(s) || p.name.ar.includes(q)); }
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Catalogue" title="Products" action={<div className="flex gap-2"><Link href="/admin/export/products" prefetch={false} className="btn-outline">Export CSV</Link><LinkButton href="/admin/products/new">New product</LinkButton></div>} />
      <form className="mb-5 flex gap-3"><input name="q" defaultValue={q} placeholder="Search by name or SKU" className="field max-w-sm" /><button className="btn-outline">Search</button></form>
      <Table head={["", "Product", "SKU", "Category", "Price", "Stock", "Flags", "Status", ""]}>
        {products.map((p) => {
          const stock = p.variants.reduce((s, v) => s + v.stock, 0);
          return (
            <tr key={p.id} className="hover:bg-ivory-deep/40">
              <Td><div className="relative h-14 w-10 overflow-hidden bg-ivory-deep">{p.images[0] && <Image src={p.images[0].url} alt="" fill sizes="40px" className="object-cover" />}</div></Td>
              <Td><Link href={`/admin/products/${p.id}`} className="font-display text-green hover:underline">{p.name.en}</Link><br /><span className="font-arabic text-xs text-stone">{p.name.ar}</span></Td>
              <Td className="font-latin text-xs">{p.sku}</Td>
              <Td className="text-xs">{p.categorySlug}</Td>
              <Td className="font-latin">{money(p.price)}{p.compareAtPrice ? <span className="ms-1 text-xs text-stone line-through">{money(p.compareAtPrice)}</span> : null}</Td>
              <Td><span className="font-latin">{stock}</span> <span className="text-xs text-stone">({p.colorways.map((c) => `${c.name.en}: ${p.variants.filter((v) => v.colorSlug === c.slug).map((v) => `${v.size} ${v.stock}`).join("/")}`).join(" · ")})</span></Td>
              <Td className="space-x-1">{p.featured && <Badge tone="gold">featured</Badge>}{p.newArrival && <Badge tone="green">new</Badge>}</Td>
              <Td><Badge tone={p.status === "active" ? "green" : p.status === "archived" ? "bordeaux" : "neutral"}>{p.status}</Badge></Td>
              <Td>
                <form action={async () => { "use server"; await setProductStatus(p.id, p.status === "archived" ? "active" : "archived"); }}>
                  <button className="text-xs text-stone underline-offset-4 hover:text-bordeaux hover:underline">{p.status === "archived" ? "Restore" : "Archive"}</button>
                </form>
              </Td>
            </tr>
          );
        })}
      </Table>
    </AdminShell>
  );
}
