import { requireAdmin } from "@/features/admin/session";
import { getProvider } from "@/services/data/provider";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { AdminForm } from "@/features/admin/components/AdminForm";
import { Badge, Card, Checkbox, Input, PageTitle, Textarea } from "@/features/admin/components/primitives";
import { saveCategory, saveCollection } from "@/features/admin/actions";
import type { Category, Collection, Product } from "@/types/index";

function CategoryFields({ c }: { c?: Category }) {
  const k = c?.id ?? "new";
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {c && <input type="hidden" name="id" value={c.id} />}
      <Input label="Name (EN)" name="name_en" defaultValue={c?.name.en} required />
      <Input label="Name (AR)" name="name_ar" defaultValue={c?.name.ar} required className="[&_input]:font-arabic [&_input]:text-right" />
      <Input label="URL slug" name="slug" defaultValue={c?.slug ?? ""} required hint="e.g. evening-dresses" />
      <Input label="Order" name="sortOrder" type="number" defaultValue={c?.sortOrder ?? 10} />
      <Textarea label="Description (EN)" name="description_en" rows={2} defaultValue={c?.description.en} />
      <Textarea label="Description (AR)" name="description_ar" rows={2} defaultValue={c?.description.ar} className="[&_textarea]:font-arabic [&_textarea]:text-right" />
      <Input label="Card image path" name="image" defaultValue={c?.image} hint="3:4, e.g. /assets/products/ss082/worn-front.webp" />
      <Input label="Hero image path" name="heroImage" defaultValue={c?.heroImage ?? ""} hint="7:3 campaign photograph" />
      <Input label="Inside category (slug)" name="parentSlug" defaultValue={c?.parentSlug ?? ""} hint="e.g. evening-dresses; the parent's page lists this category's dresses too" />
      <Input label="SEO title (EN)" name="seoTitle_en" defaultValue={c?.seo?.title.en} />
      <Input label="SEO title (AR)" name="seoTitle_ar" defaultValue={c?.seo?.title.ar} className="[&_input]:font-arabic [&_input]:text-right" />
      <Textarea label="SEO description (EN)" name="seoDescription_en" rows={2} defaultValue={c?.seo?.description.en} />
      <Textarea label="SEO description (AR)" name="seoDescription_ar" rows={2} defaultValue={c?.seo?.description.ar} className="[&_textarea]:font-arabic [&_textarea]:text-right" />
      <div className="sm:col-span-2" key={k}><Checkbox label="Shown on the site" name="isActive" defaultChecked={c ? c.isActive : true} /></div>
    </div>
  );
}

function CollectionFields({ c, products }: { c?: Collection; products: Product[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {c && <input type="hidden" name="id" value={c.id} />}
      <Input label="Name (EN)" name="name_en" defaultValue={c?.name.en} required />
      <Input label="Name (AR)" name="name_ar" defaultValue={c?.name.ar} required className="[&_input]:font-arabic [&_input]:text-right" />
      <Input label="URL slug" name="slug" defaultValue={c?.slug ?? ""} required />
      <Input label="Image path" name="image" defaultValue={c?.image} />
      <Textarea label="Description (EN)" name="description_en" rows={2} defaultValue={c?.description.en} />
      <Textarea label="Description (AR)" name="description_ar" rows={2} defaultValue={c?.description.ar} className="[&_textarea]:font-arabic [&_textarea]:text-right" />
      <div className="sm:col-span-2">
        <p className="field-label">Dresses in this collection</p>
        <div className="grid max-h-56 gap-1 overflow-y-auto border border-line p-3 sm:grid-cols-2">
          {products.map((p) => <label key={p.id} className="flex items-center gap-2 text-sm"><input type="checkbox" name="productIds" value={p.id} defaultChecked={c?.productIds.includes(p.id)} className="accent-green" />{p.name.en} <span className="font-latin text-xs text-stone">{p.sku}</span></label>)}
        </div>
      </div>
      <div className="sm:col-span-2"><Checkbox label="Shown on the site" name="isActive" defaultChecked={c ? c.isActive : true} /></div>
    </div>
  );
}

/** Categories (what the menu and the shop filters show) and collections (hand-picked sets of dresses). */
export default async function AdminCatalogue() {
  const session = await requireAdmin("products.view");
  const provider = await getProvider();
  const [categories, collections, products] = await Promise.all([provider.listCategories(true), provider.listCollections(true), provider.listProducts({ includeInactive: true })]);
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Catalogue" title="Categories and collections" />
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="space-y-4">
          <h2 className="font-display text-lg text-green">Categories</h2>
          <p className="text-xs text-stone">Categories appear in the menu, the shop filters and the home page (the order and which are featured come from Website content).</p>
          {categories.filter((c) => c.kind === "dresses").map((c) => (
            <details key={c.id} className="border border-line bg-white/60">
              <summary className="flex cursor-pointer items-center justify-between px-5 py-3 font-display text-green">{c.name.en} <span className="ms-2 font-body text-xs text-stone">/{c.slug}</span><span className="ms-auto">{c.isActive ? <Badge tone="green">shown</Badge> : <Badge>hidden</Badge>}</span></summary>
              <div className="border-t border-line p-5"><AdminForm action={saveCategory} submitLabel="Save category"><CategoryFields c={c} /></AdminForm></div>
            </details>
          ))}
          <Card title="New category"><AdminForm action={saveCategory} submitLabel="Create category" resetOnSuccess><CategoryFields /></AdminForm></Card>
        </div>
        <div className="space-y-4">
          <h2 className="font-display text-lg text-green">Collections</h2>
          <p className="text-xs text-stone">Hand-picked sets of dresses (an edit, a season, a story). New arrivals come from the product flag, not from a collection.</p>
          {collections.map((c) => (
            <details key={c.id} className="border border-line bg-white/60">
              <summary className="flex cursor-pointer items-center justify-between px-5 py-3 font-display text-green">{c.name.en} <span className="ms-2 font-body text-xs text-stone">{c.productIds.length} dresses</span><span className="ms-auto">{c.isActive ? <Badge tone="green">shown</Badge> : <Badge>hidden</Badge>}</span></summary>
              <div className="border-t border-line p-5"><AdminForm action={saveCollection} submitLabel="Save collection"><CollectionFields c={c} products={products} /></AdminForm></div>
            </details>
          ))}
          <Card title="New collection"><AdminForm action={saveCollection} submitLabel="Create collection" resetOnSuccess><CollectionFields products={products} /></AdminForm></Card>
        </div>
      </div>
    </AdminShell>
  );
}
