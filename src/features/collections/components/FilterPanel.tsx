"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useState, useTransition, type ReactNode } from "react";
import { FilterIcon } from "@/components/icons";
import { Drawer } from "@/components/ui/Drawer";
import { Button } from "@/components/ui/Button";
import { Price } from "@/components/ui/Typography";
import { useI18n } from "@/components/providers/I18nProvider";
import { SIZES, type Category, type ProductColor } from "@/types/index";
import { cn } from "@/lib/utils";
import { fmt } from "@/lib/i18n";
import type { SortKey } from "@/features/products/catalogue";

type Props = { categories: Category[]; colors: ProductColor[]; showCategories: boolean; priceBounds: [number, number]; resultCount: number };

function useParamState() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [, start] = useTransition();
  const set = useCallback((key: string, values: string[] | string | null) => {
    const next = new URLSearchParams(sp.toString());
    if (!values || (Array.isArray(values) && values.length === 0)) next.delete(key);
    else next.set(key, Array.isArray(values) ? values.join(",") : values);
    start(() => router.replace(`${pathname}${next.toString() ? `?${next}` : ""}`, { scroll: false }));
  }, [router, pathname, sp]);
  const list = useCallback((key: string) => (sp.get(key) ?? "").split(",").filter(Boolean), [sp]);
  const toggle = useCallback((key: string, value: string) => {
    const cur = list(key);
    set(key, cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value]);
  }, [list, set]);
  const clear = useCallback(() => start(() => router.replace(pathname, { scroll: false })), [router, pathname]);
  return { sp, set, list, toggle, clear };
}

export function SortSelect() {
  const { dict } = useI18n();
  const { sp, set } = useParamState();
  const options: Array<[SortKey, string]> = [["featured", dict.shop.sortFeatured], ["newest", dict.shop.sortNewest], ["price-asc", dict.shop.sortPriceAsc], ["price-desc", dict.shop.sortPriceDesc]];
  return (
    <label className="caps-sm flex items-center gap-3 whitespace-nowrap text-stone">
      <span className="hidden sm:inline">{dict.shop.sort}</span>
      <select aria-label={dict.shop.sort} value={sp.get("sort") ?? "featured"} onChange={(e) => set("sort", e.target.value === "featured" ? null : e.target.value)} className="caps-sm min-h-11 max-w-[48vw] cursor-pointer truncate border-b border-line bg-transparent py-1 pe-5 font-body text-green focus:outline-none sm:max-w-none">
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-line py-6 first:border-t-0 first:pt-0">
      <legend className="eyebrow mb-4 text-green">{title}</legend>
      {children}
    </fieldset>
  );
}

function Check({ checked, onChange, label, swatch }: { checked: boolean; onChange: () => void; label: string; swatch?: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 py-1.5 text-sm text-ink/80 hover:text-green">
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span className={cn("flex h-4 w-4 items-center justify-center border transition-colors", checked ? "border-green bg-green" : "border-line")}>{checked && <span className="h-1.5 w-1.5 bg-ivory" />}</span>
      {swatch && <span className="h-3.5 w-3.5 rounded-full border border-line" style={{ backgroundColor: swatch }} />}
      {label}
    </label>
  );
}

function FilterGroups({ categories, colors, showCategories, priceBounds }: Omit<Props, "resultCount">) {
  const { locale, dict } = useI18n();
  const { sp, set, list, toggle } = useParamState();
  const [min, max] = priceBounds;
  const steps = Array.from(new Set([Math.floor(min / 50) * 50 + 50, Math.ceil((min + max) / 2 / 50) * 50, Math.ceil(max / 50) * 50])).filter((v) => v > min || v >= max);
  const currentMax = sp.get("max");
  return (
    <div>
      {showCategories && (
        <Group title={dict.shop.category}>
          {categories.map((c) => <Check key={c.id} checked={list("category").includes(c.slug)} onChange={() => toggle("category", c.slug)} label={c.name[locale]} />)}
        </Group>
      )}
      <Group title={dict.shop.sizes}>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((s) => {
            const on = list("size").includes(s);
            return <button key={s} type="button" aria-pressed={on} onClick={() => toggle("size", s)} className={cn("min-h-11 min-w-11 border px-3 py-2 font-latin text-sm transition-colors", on ? "border-green bg-green text-ivory" : "border-line text-green hover:border-green")}>{s}</button>;
          })}
        </div>
      </Group>
      <Group title={dict.shop.colours}>
        <div className="flex flex-wrap gap-2">
          {colors.map((c) => {
            const on = list("color").includes(c.slug);
            return (
              <button key={c.slug} type="button" aria-pressed={on} onClick={() => toggle("color", c.slug)} className={cn("inline-flex min-h-10 items-center gap-2 border px-3 py-1.5 text-xs transition-colors", on ? "border-green bg-green text-ivory" : "border-line text-green hover:border-green")}>
                <span className="h-3 w-3 rounded-full border border-line/60" style={{ backgroundColor: c.hex }} aria-hidden />{c.name[locale]}
              </button>
            );
          })}
        </div>
      </Group>
      {min !== max && (
      <Group title={dict.shop.priceRange}>
        <div className="flex flex-wrap gap-2">
          {steps.map((v) => {
            const on = currentMax === String(v);
            return <button key={v} type="button" aria-pressed={on} onClick={() => set("max", on ? null : String(v))} className={cn("min-h-11 border px-3 py-2 text-xs transition-colors", on ? "border-green bg-green text-ivory" : "border-line text-green hover:border-green")}>{dict.shop.upTo} <Price amount={v} locale={locale} /></button>;
          })}
        </div>
      </Group>
      )}
    </div>
  );
}

export function FilterSidebar(props: Props) {
  const { dict } = useI18n();
  const { sp, clear } = useParamState();
  const active = ["category", "size", "color", "max", "min", "q"].some((k) => sp.get(k));
  return (
    <aside className="hidden w-60 shrink-0 lg:block">
      <div className="sticky top-28">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-lg text-green">{dict.shop.filters}</h2>
          {active && <button type="button" onClick={clear} className="text-xs text-stone underline underline-offset-4 hover:text-bordeaux">{dict.shop.clearFilters}</button>}
        </div>
        <FilterGroups {...props} />
      </div>
    </aside>
  );
}

export function FilterDrawerButton(props: Props) {
  const { dict } = useI18n();
  const { clear } = useParamState();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="caps-sm inline-flex min-h-11 items-center gap-2 whitespace-nowrap px-1 text-green lg:hidden">
        <FilterIcon className="h-4 w-4" />{dict.shop.filters}
      </button>
      <Drawer open={open} onClose={() => setOpen(false)} side="bottom" heightClass="max-h-[86svh]" label={dict.shop.filters} closeLabel={dict.nav.close} title={dict.shop.filters}
        footer={<div className="grid grid-cols-2 gap-3"><Button variant="outline" onClick={clear}>{dict.shop.clearFilters}</Button><Button onClick={() => setOpen(false)}>{fmt(dict.shop.showResults, { count: props.resultCount })}</Button></div>}>
        <FilterGroups {...props} />
      </Drawer>
    </>
  );
}

/** Applied filters as removable chips under the toolbar (phones and desktop). */
export function ActiveFilterChips({ categories, colors }: Pick<Props, "categories" | "colors">) {
  const { locale, dict } = useI18n();
  const { sp, list, toggle, set, clear } = useParamState();
  const chips: Array<{ key: string; label: string; remove: () => void }> = [
    ...list("category").map((v) => ({ key: `c-${v}`, label: categories.find((c) => c.slug === v)?.name[locale] ?? v, remove: () => toggle("category", v) })),
    ...list("size").map((v) => ({ key: `s-${v}`, label: `${dict.shop.sizes} ${v}`, remove: () => toggle("size", v) })),
    ...list("color").map((v) => ({ key: `k-${v}`, label: colors.find((c) => c.slug === v)?.name[locale] ?? v, remove: () => toggle("color", v) })),
    ...(sp.get("q") ? [{ key: "q", label: `“${sp.get("q")}”`, remove: () => set("q", null) }] : []),
    ...(sp.get("max") ? [{ key: "max", label: `${dict.shop.upTo} QAR ${sp.get("max")}`, remove: () => set("max", null) }] : []),
  ];
  if (!chips.length) return null;
  return (
    <ul className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pt-4 sm:mx-0 sm:flex-wrap sm:px-0" aria-label={dict.shop.filters}>
      {chips.map((c) => (
        <li key={c.key} className="shrink-0">
          <button type="button" onClick={c.remove} className="inline-flex min-h-11 items-center gap-2 border border-green/40 px-3 text-xs text-green">
            {c.label}<span aria-hidden className="text-stone">×</span>
          </button>
        </li>
      ))}
      <li className="shrink-0"><button type="button" onClick={clear} className="min-h-11 px-2 text-xs text-stone underline underline-offset-4">{dict.shop.clearFilters}</button></li>
    </ul>
  );
}
