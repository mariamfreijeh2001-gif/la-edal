"use client";
import { useActionState } from "react";
import { saveContent, type ActionState } from "@/features/admin/actions";
import { Card, Checkbox, Input, Textarea } from "@/features/admin/components/primitives";
import type { SiteContent } from "@/types/index";

export function ContentForm({ content }: { content: SiteContent }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(saveContent, { status: "idle" });
  const hero = content.banners[0];
  const policies = ["shipping", "returns", "privacy", "terms"] as const;
  return (
    <form action={action} className="space-y-6">
      {state.status !== "idle" && <p className={`border px-4 py-3 text-sm ${state.status === "success" ? "border-green/30 bg-green/5 text-green" : "border-bordeaux/40 bg-bordeaux/5 text-bordeaux"}`}>{state.message}</p>}
      {hero && (
        <Card title="Homepage hero banner">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Eyebrow (EN)" name="hero_eyebrow_en" defaultValue={hero.eyebrow.en} />
            <Input label="Eyebrow (AR)" name="hero_eyebrow_ar" defaultValue={hero.eyebrow.ar} className="[&_input]:font-arabic [&_input]:text-right" />
            <Input label="Title (EN)" name="hero_title_en" defaultValue={hero.title.en} />
            <Input label="Title (AR)" name="hero_title_ar" defaultValue={hero.title.ar} className="[&_input]:font-arabic [&_input]:text-right" />
            <Textarea label="Body (EN)" name="hero_body_en" rows={3} defaultValue={hero.body.en} />
            <Textarea label="Body (AR)" name="hero_body_ar" rows={3} defaultValue={hero.body.ar} className="[&_textarea]:font-arabic [&_textarea]:text-right" />
            <Input label="Button label (EN)" name="hero_cta_en" defaultValue={hero.ctaLabel.en} />
            <Input label="Button label (AR)" name="hero_cta_ar" defaultValue={hero.ctaLabel.ar} className="[&_input]:font-arabic [&_input]:text-right" />
            <Input label="Button link" name="hero_href" defaultValue={hero.ctaHref} hint="Path without language prefix, e.g. /shop" />
            <Input label="Image (landscape)" name="hero_image" defaultValue={hero.image} />
            <Input label="Image (portrait, mobile)" name="hero_image_portrait" defaultValue={hero.imagePortrait ?? ""} hint={hero.frames?.length ? `Additional views cross-faded in the hero: ${hero.frames.map((f) => f.image).join(", ")} (edit in src/services/data/seed/settings.ts)` : undefined} />
          </div>
        </Card>
      )}
      <Card title="Brand content">
        <p className="text-sm text-stone">Homepage section copy, the About page and the Experience page are maintained in the bilingual dictionaries at <code className="font-mono text-xs">src/messages/en.ts</code> and <code className="font-mono text-xs">ar.ts</code>, so every phrase is reviewed in both languages together.</p>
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
