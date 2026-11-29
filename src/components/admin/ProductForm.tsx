"use client";
import { useActionState } from "react";
import { saveProduct, type ActionState } from "@/app/admin/actions";
import { Card, Checkbox, Input, Textarea } from "./ui";
import { SIZES, type Category, type Product } from "@/lib/types";

export function ProductForm({ product, categories, saved }: { product: Product | null; categories: Category[]; saved?: boolean }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(saveProduct, { status: "idle" });
  const p = product;
  return (
    <form action={action} className="grid gap-6 xl:grid-cols-[1fr_360px]">
      {p && <input type="hidden" name="id" value={p.id} />}
      <div className="space-y-6">
        {saved && <p className="border border-green/30 bg-green/5 px-4 py-3 text-sm text-green">Product saved.</p>}
        {state.status === "error" && <p role="alert" className="border border-bordeaux/40 bg-bordeaux/5 px-4 py-3 text-sm text-bordeaux">{state.message}</p>}
        <Card title="Identity">
          <div className="grid gap-5 sm:grid-cols-2">
            <Input label="SKU" name="sku" defaultValue={p?.sku ?? "LE-DR-013"} required />
            <Input label="Slug" name="slug" defaultValue={p?.slug ?? ""} required hint="Used in the URL, e.g. elodie-dress" />
            <Input label="Name (EN)" name="name_en" defaultValue={p?.name.en} required />
            <Input label="Name (AR)" name="name_ar" defaultValue={p?.name.ar} required className="[&_input]:font-arabic [&_input]:text-right" />
            <Textarea label="Description (EN)" name="description_en" defaultValue={p?.description.en} />
            <Textarea label="Description (AR)" name="description_ar" defaultValue={p?.description.ar} className="[&_textarea]:font-arabic [&_textarea]:text-right" />
          </div>
        </Card>
        <Card title="Product details (bullet points)">
          <div className="grid gap-4 sm:grid-cols-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="contents">
                <Input label={`Detail ${i + 1} (EN)`} name={`detail_${i}_en`} defaultValue={p?.details[i]?.en} />
                <Input label={`Detail ${i + 1} (AR)`} name={`detail_${i}_ar`} defaultValue={p?.details[i]?.ar} className="[&_input]:font-arabic [&_input]:text-right" />
              </div>
            ))}
          </div>
        </Card>
        <Card title="Photography">
          <Textarea label="Image URLs (one per line, first = main)" name="images" rows={4} mono defaultValue={p?.images.map((i) => i.url).join("\n") ?? ""} hint="Upload to /public/products/<slug>/ or the Supabase 'products' storage bucket, then paste the paths. 3:4 ratio, WebP recommended." />
        </Card>
        <Card title="SEO">
          <div className="grid gap-5 sm:grid-cols-2">
            <Input label="SEO title (EN)" name="seoTitle_en" defaultValue={p?.seo.title.en} />
            <Input label="SEO title (AR)" name="seoTitle_ar" defaultValue={p?.seo.title.ar} className="[&_input]:font-arabic [&_input]:text-right" />
            <Textarea label="SEO description (EN)" name="seoDescription_en" rows={2} defaultValue={p?.seo.description.en} />
            <Textarea label="SEO description (AR)" name="seoDescription_ar" rows={2} defaultValue={p?.seo.description.ar} className="[&_textarea]:font-arabic [&_textarea]:text-right" />
          </div>
        </Card>
      </div>
      <div className="space-y-6">
        <Card title="Merchandising">
          <div className="space-y-5">
            <div>
              <label htmlFor="status" className="field-label">Status</label>
              <select id="status" name="status" defaultValue={p?.status ?? "draft"} className="field"><option value="active">Active</option><option value="draft">Draft</option><option value="archived">Archived</option></select>
            </div>
            <div>
              <label htmlFor="categorySlug" className="field-label">Category</label>
              <select id="categorySlug" name="categorySlug" defaultValue={p?.categorySlug ?? categories[0]?.slug} className="field">{categories.map((c) => <option key={c.id} value={c.slug}>{c.name.en}</option>)}</select>
            </div>
            <Input label="Price (QAR)" name="price" type="number" step="0.01" defaultValue={p?.price ?? 100} required />
            <Checkbox label="Featured" name="featured" defaultChecked={p?.featured} />
            <Checkbox label="New arrival" name="newArrival" defaultChecked={p?.newArrival} />
          </div>
        </Card>
        <Card title="Colour">
          <div className="space-y-4">
            <Input label="Colour name (EN)" name="colorName_en" defaultValue={p?.color.name.en} required />
            <Input label="Colour name (AR)" name="colorName_ar" defaultValue={p?.color.name.ar} required className="[&_input]:font-arabic [&_input]:text-right" />
            <Input label="Swatch (hex)" name="colorHex" defaultValue={p?.color.hex ?? "#1F3F34"} required />
          </div>
        </Card>
        <Card title="Inventory per size">
          <div className="grid grid-cols-3 gap-3">
            {SIZES.map((s) => <Input key={s} label={s} name={`stock_${s}`} type="number" defaultValue={p?.variants.find((v) => v.size === s)?.stock ?? 0} />)}
          </div>
          <p className="mt-3 text-xs text-stone">Sizes are defined centrally in lib/types.ts (currently {SIZES.join(", ")}).</p>
        </Card>
        <button type="submit" disabled={pending} className="btn-primary w-full">{pending ? "Saving…" : "Save product"}</button>
      </div>
    </form>
  );
}
