"use client";
import { useActionState } from "react";
import { saveProduct, type ActionState } from "@/features/admin/actions";
import { Card, Checkbox, Input, Textarea } from "@/features/admin/components/primitives";
import { ImageUploader } from "@/features/admin/components/ImageUploader";
import { ALL_SIZES, SIZES, type Category, type Product } from "@/types/index";

export function ProductForm({ product, categories, saved, canUpload }: { product: Product | null; categories: Category[]; saved?: boolean; canUpload: boolean }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(saveProduct, { status: "idle" });
  const p = product;
  const sizes = p?.sizes?.length ? p.sizes : [...SIZES];
  const folder = p?.slug ?? "new";
  return (
    <form action={action} className="grid gap-6 xl:grid-cols-[1fr_360px]">
      {p && <input type="hidden" name="id" value={p.id} />}
      <div className="space-y-6">
        {saved && <p className="border border-green/30 bg-green/5 px-4 py-3 text-sm text-green">Product saved.</p>}
        {state.status === "error" && <p role="alert" className="border border-bordeaux/40 bg-bordeaux/5 px-4 py-3 text-sm text-bordeaux">{state.message}</p>}
        <Card title="Identity">
          <div className="grid gap-5 sm:grid-cols-2">
            <Input label="SKU / style code" name="sku" defaultValue={p?.sku ?? ""} required hint="e.g. SS082; letters, digits and hyphens" />
            <Input label="URL slug" name="slug" defaultValue={p?.slug ?? ""} required hint="e.g. ss082" />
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
        <Card title="Colourways and photography">
          <p className="mb-5 text-xs text-stone">Each colour has its own photographs. Upload a photograph (JPEG, PNG or WebP; it is stored as WebP) or paste a path, one per line, the first being the main view. Leave a colourway name empty to omit it.</p>
          <div className="space-y-6">
            {[0, 1, 2, 3].map((i) => {
              const c = p?.colorways[i];
              return (
                <fieldset key={i} className="border border-line p-4">
                  <legend className="px-2 text-xs uppercase tracking-[0.16em] text-stone">Colourway {i + 1}{i === 0 ? " (default)" : ""}</legend>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <Input label="Colour name (EN)" name={`cw_${i}_name_en`} defaultValue={c?.name.en} required={i === 0} />
                    <Input label="Colour name (AR)" name={`cw_${i}_name_ar`} defaultValue={c?.name.ar} className="[&_input]:font-arabic [&_input]:text-right" />
                    <Input label="Swatch (hex)" name={`cw_${i}_hex`} defaultValue={c?.hex ?? (i === 0 ? "#1F3F34" : "")} />
                    <input type="hidden" name={`cw_${i}_slug`} value={c?.slug ?? ""} readOnly />
                    <Textarea label="Image paths (one per line, first = main)" name={`cw_${i}_images`} rows={3} mono defaultValue={c?.images.map((img) => img.url).join("\n") ?? ""} className="sm:col-span-3" />
                    {canUpload && <div className="sm:col-span-3"><ImageUploader folder={`${folder}/${c?.slug ?? `colour-${i + 1}`}`} targetName={`cw_${i}_images`} /></div>}
                    {!p && (
                      <div className="sm:col-span-3">
                        <p className="field-label">Opening stock per size</p>
                        <div className="grid grid-cols-5 gap-3">{ALL_SIZES.map((s) => <Input key={s} label={s} name={`cw_${i}_stock_${s}`} type="number" defaultValue={0} />)}</div>
                      </div>
                    )}
                  </div>
                </fieldset>
              );
            })}
          </div>
          {p && <p className="mt-4 text-xs text-stone">Stock is managed in Inventory, where every change is recorded; saving this form never changes stock.</p>}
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
              <select id="status" name="status" defaultValue={p?.status ?? "draft"} className="field"><option value="active">Published</option><option value="draft">Draft (hidden)</option><option value="archived">Archived</option></select>
            </div>
            <div>
              <label htmlFor="categorySlug" className="field-label">Category</label>
              <select id="categorySlug" name="categorySlug" defaultValue={p?.categorySlug ?? categories[0]?.slug} className="field">{categories.map((c) => <option key={c.id} value={c.slug}>{c.name.en}{c.isActive ? "" : " (hidden)"}</option>)}</select>
            </div>
            <Input label="Price (QAR)" name="price" type="number" step="0.01" defaultValue={p?.price ?? 100} required />
            <Input label="Was price (QAR, optional)" name="compareAtPrice" type="number" step="0.01" defaultValue={p?.compareAtPrice ?? ""} hint="Shown struck through when higher than the price" />
            <Checkbox label="Featured (first in listings)" name="featured" defaultChecked={p?.featured} />
            <Checkbox label="New arrival (home page and New arrivals)" name="newArrival" defaultChecked={p?.newArrival} />
          </div>
        </Card>
        <Card title="Sizes">
          <p className="mb-3 text-xs text-stone">Tick the sizes this dress is sold in. Larger sizes and made to measure are handled on request.</p>
          <div className="flex flex-wrap gap-4">{ALL_SIZES.map((s) => <Checkbox key={s} label={s} name={`size_${s}`} defaultChecked={sizes.includes(s)} />)}</div>
        </Card>
        <button type="submit" disabled={pending} className="btn-primary w-full">{pending ? "Saving…" : "Save product"}</button>
      </div>
    </form>
  );
}
