"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState, useTransition } from "react";
import { CloseIcon, FilterIcon } from "@/components/icons";
import { useI18n } from "@/components/providers/I18nProvider";
import { SIZES, type Category, type ProductColor } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";
import type { SortKey } from "@/lib/catalogue";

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
  const list = (key: string) => (sp.get(key) ?? "").split(",").filter(Boolean);
  const toggle = (key: string, value: string) => {
    const cur = list(key);
    set(key, cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value]);
  };
  const clear = () => start(() => router.replace(pathname, { scroll: false }));
  return { sp, set, list, toggle, clear };
}

export function SortSelect() {
  const { dict } = useI18n();
  const { sp, set } = useParamState();
  const options: Array<[SortKey, string]> = [["featured", dict.shop.sortFeatured], ["newest", dict.shop.sortNewest], ["price-asc", dict.shop.sortPriceAsc], ["price-desc", dict.shop.sortPriceDesc]];
  return (
    <label className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-stone [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-xs">
      <span>{dict.shop.sort}</span>
      <select value={sp.get("sort") ?? "featured"} onChange={(e) => set("sort", e.target.value === "featured" ? null : e.target.value)} className="cursor-pointer border-b border-line bg-transparent py-1 pe-6 font-body text-[11px] uppercase tracking-[0.18em] text-green focus:outline-none [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-xs">
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );
}

function FilterGroups({ categories, colors, showCategories, priceBounds }: Omit<Props, "resultCount">) {
  const { locale, dict } = useI18n();
  const { sp, set, list, toggle } = useParamState();
  const [min, max] = priceBounds;
  const steps = Array.from(new Set([Math.floor(min / 50) * 50 + 50, Math.ceil((min + max) / 2 / 50) * 50, Math.ceil(max / 50) * 50])).filter((v) => v > min || v >= max);
  const currentMax = sp.get("max");
  const Group = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <fieldset className="border-t border-line py-6 first:border-t-0 first:pt-0">
      <legend className="eyebrow mb-4 text-green">{title}</legend>
      {children}
    </fieldset>
  );
  const Check = ({ checked, onChange, label, swatch }: { checked: boolean; onChange: () => void; label: string; swatch?: string }) => (
    <label className="flex cursor-pointer items-center gap-3 py-1.5 text-sm text-ink/80 hover:text-green">
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span className={cn("flex h-4 w-4 items-center justify-center border transition-colors", checked ? "border-green bg-green" : "border-line")}>{checked && <span className="h-1.5 w-1.5 bg-ivory" />}</span>
      {swatch && <span className="h-3.5 w-3.5 rounded-full border border-line" style={{ backgroundColor: swatch }} />}
      {label}
    </label>
  );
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
            return <button key={s} type="button" aria-pressed={on} onClick={() => toggle("size", s)} className={cn("min-w-11 border px-3 py-2 font-latin text-sm transition-colors", on ? "border-green bg-green text-ivory" : "border-line text-green hover:border-green")}>{s}</button>;
          })}
        </div>
      </Group>
      <Group title={dict.shop.colours}>
        {colors.map((c) => <Check key={c.slug} checked={list("color").includes(c.slug)} onChange={() => toggle("color", c.slug)} label={c.name[locale]} swatch={c.hex} />)}
      </Group>
      <Group title={dict.shop.priceRange}>
        <div className="flex flex-wrap gap-2">
          {steps.map((v) => {
            const on = currentMax === String(v);
            return <button key={v} type="button" aria-pressed={on} onClick={() => set("max", on ? null : String(v))} className={cn("border px-3 py-2 text-xs transition-colors", on ? "border-green bg-green text-ivory" : "border-line text-green hover:border-green")}>{dict.shop.upTo} <span className="font-latin">{formatPrice(v, locale)}</span></button>;
          })}
        </div>
      </Group>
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
  const { dict, dir } = useI18n();
  const { clear } = useParamState();
  const [open, setOpen] = useState(false);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-green lg:hidden [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-xs">
        <FilterIcon className="h-4 w-4" />{dict.shop.filters}
      </button>
      <AnimatePresence>
        {open && (
          <>
            <motion.button aria-label={dict.nav.close} className="fixed inset-0 z-50 bg-green-deep/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.aside role="dialog" aria-modal="true" aria-label={dict.shop.filters}
              className="fixed inset-y-0 end-0 z-50 flex w-[88vw] max-w-sm flex-col bg-ivory"
              initial={{ x: dir === "rtl" ? "-100%" : "100%" }} animate={{ x: 0 }} exit={{ x: dir === "rtl" ? "-100%" : "100%" }} transition={{ type: "tween", duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
              <div className="flex items-center justify-between border-b border-line px-6 py-5">
                <h2 className="font-display text-xl text-green">{dict.shop.filters}</h2>
                <button type="button" aria-label={dict.nav.close} onClick={() => setOpen(false)} className="-me-2 p-2 text-green"><CloseIcon className="h-6 w-6" /></button>
              </div>
              <div className="flex-1 overflow-y-auto px-6 py-6"><FilterGroups {...props} /></div>
              <div className="grid grid-cols-2 gap-3 border-t border-line px-6 py-5">
                <button type="button" onClick={() => { clear(); }} className="btn-outline">{dict.shop.clearFilters}</button>
                <button type="button" onClick={() => setOpen(false)} className="btn-primary">{dict.shop.apply}</button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
