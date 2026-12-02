"use client";
import { useActionState } from "react";
import { saveContent, type ActionState } from "@/features/admin/actions";
import { Card, Checkbox, Input, Textarea } from "@/features/admin/components/primitives";
import type { Category, HomepageBanner, SiteContent } from "@/types/index";

function BannerFields({ b, k }: { b?: HomepageBanner; k: string }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Input label="Eyebrow (EN)" name={`banner_${k}_eyebrow_en`} defaultValue={b?.eyebrow.en} />
      <Input label="Eyebrow (AR)" name={`banner_${k}_eyebrow_ar`} defaultValue={b?.eyebrow.ar} className="[&_input]:font-arabic [&_input]:text-right" />
      <Input label="Title (EN)" name={`banner_${k}_title_en`} defaultValue={b?.title.en} />
      <Input label="Title (AR)" name={`banner_${k}_title_ar`} defaultValue={b?.title.ar} className="[&_input]:font-arabic [&_input]:text-right" />
      <Textarea label="Body (EN)" name={`banner_${k}_body_en`} rows={3} defaultValue={b?.body.en} />
      <Textarea label="Body (AR)" name={`banner_${k}_body_ar`} rows={3} defaultValue={b?.body.ar} className="[&_textarea]:font-arabic [&_textarea]:text-right" />
      <Input label="Button label (EN)" name={`banner_${k}_cta_en`} defaultValue={b?.ctaLabel.en} />
      <Input label="Button label (AR)" name={`banner_${k}_cta_ar`} defaultValue={b?.ctaLabel.ar} className="[&_input]:font-arabic [&_input]:text-right" />
      <Input label="Button link" name={`banner_${k}_href`} defaultValue={b?.ctaHref ?? "/shop"} hint="Path without language prefix, e.g. /shop" />
      <Input label="Image (landscape, 7:3)" name={`banner_${k}_image`} defaultValue={b?.image} hint="A path under /assets or an uploaded image URL" />
      <Input label="Image (portrait, phones)" name={`banner_${k}_image_portrait`} defaultValue={b?.imagePortrait ?? ""} />
    </div>
  );
}

export function ContentForm({ content, categories }: { content: SiteContent; categories: Category[] }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(saveContent, { status: "idle" });
  const policies = ["shipping", "returns", "privacy", "terms"] as const;
  const activeId = content.banners.find((b) => b.active)?.id ?? content.banners[0]?.id;
  return (
    <form action={action} className="space-y-6">
      {state.status !== "idle" && <p className={`border px-4 py-3 text-sm ${state.status === "success" ? "border-green/30 bg-green/5 text-green" : "border-bordeaux/40 bg-bordeaux/5 text-bordeaux"}`}>{state.message}</p>}
      <Card title="Homepage hero banners">
        <p className="mb-4 text-xs text-stone">Keep several banners ready (a season, a campaign, Ramadan) and choose which one the home page shows.</p>
        <div className="space-y-4">
          {content.banners.map((b) => (
            <details key={b.id} open={b.active} className="border border-line">
              <summary className="flex cursor-pointer flex-wrap items-center gap-4 px-4 py-3 font-display text-green">
                <label className="flex items-center gap-2 text-sm" onClick={(e) => e.stopPropagation()}><input type="radio" name="activeBanner" value={b.id} defaultChecked={b.id === activeId} className="accent-green" /> Show this one</label>
                <span>{b.title.en || "(untitled)"}</span>
                <label className="ms-auto flex items-center gap-2 text-xs text-stone" onClick={(e) => e.stopPropagation()}><input type="checkbox" name={`banner_${b.id}_remove`} className="accent-bordeaux" /> remove</label>
              </summary>
              <input type="hidden" name="banner_id" value={b.id} />
              <div className="border-t border-line p-4"><BannerFields b={b} k={b.id} /></div>
            </details>
          ))}
          <details className="border border-dashed border-line">
            <summary className="flex cursor-pointer items-center gap-4 px-4 py-3 font-display text-green"><label className="flex items-center gap-2 text-sm" onClick={(e) => e.stopPropagation()}><input type="radio" name="activeBanner" value="new" className="accent-green" /> Show this one</label>Add a banner</summary>
            <div className="border-t border-line p-4"><BannerFields k="new" /><p className="mt-2 text-xs text-stone">Give it a title to add it.</p></div>
          </details>
        </div>
      </Card>
      <Card title="Home page collections">
        <p className="mb-3 text-xs text-stone">Which categories appear in the collections section of the home page, in this order. Tick none to show every active dress category.</p>
        <div className="flex flex-wrap gap-4">{categories.filter((c) => c.kind === "dresses").map((c) => <Checkbox key={c.id} label={`${c.name.en}${c.isActive ? "" : " (hidden)"}`} name="featuredCollectionSlugs" value={c.slug} defaultChecked={content.featuredCollectionSlugs.includes(c.slug)} />)}</div>
      </Card>
      <Card title="Brand content">
        <p className="text-sm text-stone">Homepage section copy and the story page are maintained in the bilingual dictionaries at <code className="font-mono text-xs">src/messages/en.ts</code> and <code className="font-mono text-xs">ar.ts</code>, so every phrase is reviewed in both languages together. Product copy is edited per product; category copy under Categories & collections.</p>
      </Card>
      {policies.map((k) => {
        const p = content.policies[k];
        return (
          <Card key={k} title={`Policy — ${p.title.en}`}>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Title (EN)" name={`${k}_title_en`} defaultValue={p.title.en} />
              <Input label="Title (AR)" name={`${k}_title_ar`} defaultValue={p.title.ar} className="[&_input]:font-arabic [&_input]:text-right" />
              <Textarea label="Body (EN)" name={`${k}_body_en`} rows={10} defaultValue={p.body.en} hint="Use '## ' for headings and blank lines between paragraphs. Text in [brackets] is shown as a to-do." />
              <Textarea label="Body (AR)" name={`${k}_body_ar`} rows={10} defaultValue={p.body.ar} className="[&_textarea]:font-arabic [&_textarea]:text-right" />
              <div className="sm:col-span-2"><Checkbox label="Approved by the business (hides the draft notice on the storefront)" name={`${k}_approved`} defaultChecked={p.approved} /></div>
            </div>
          </Card>
        );
      })}
      <button type="submit" disabled={pending} className="btn-primary">{pending ? "Saving…" : "Save content"}</button>
    </form>
  );
}
