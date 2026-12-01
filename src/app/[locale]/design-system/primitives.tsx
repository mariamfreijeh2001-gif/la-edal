import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Section index for the in-page navigation. Captions are English: this is an internal page. */
export const SECTIONS = [
  { id: "colour", n: "01", title: "Colour" },
  { id: "type", n: "02", title: "Type" },
  { id: "layout", n: "03", title: "Spacing and layout" },
  { id: "buttons", n: "04", title: "Buttons and links" },
  { id: "fields", n: "05", title: "Fields" },
  { id: "rows", n: "06", title: "Rows and headings" },
  { id: "commerce", n: "07", title: "Product and commerce" },
  { id: "overlays", n: "08", title: "Overlays and feedback" },
  { id: "phone", n: "09", title: "Phone" },
  { id: "motion", n: "10", title: "Motion" },
  { id: "marks", n: "11", title: "Marks and icons" },
] as const;

const caption = "text-[11px] uppercase tracking-[0.12em]";

export function Section({ id, n, title, intro, rules, children }: { id: string; n: string; title: string; intro?: string; rules?: string[]; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-line py-16 first:border-t-0 first:pt-0" dir="ltr">
      <p className="eyebrow font-latin"><span className="numeral me-3 text-stone">{n}</span>{title}</p>
      {intro && <p className="lede mt-3 max-w-2xl font-latin">{intro}</p>}
      {rules && rules.length > 0 && <Rules items={rules} />}
      <div className="mt-10 space-y-14">{children}</div>
    </section>
  );
}

/** The rules a section is built to, each ending with the research section it comes from. */
export function Rules({ items }: { items: string[] }) {
  return (
    <div dir="ltr" className="mt-6 max-w-3xl border-t border-line pt-4 font-latin">
      <p className={cn(caption, "text-stone")}>Rules</p>
      <ul className="mt-2 space-y-1.5 text-sm text-ink/85">
        {items.map((r) => <li key={r} className="flex gap-3"><span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-line" />{r}</li>)}
      </ul>
    </div>
  );
}

export function Group({ title, note, cols = 3, children }: { title: string; note?: string; cols?: 1 | 2 | 3 | 4; children: ReactNode }) {
  const grid = { 1: "grid-cols-1", 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 xl:grid-cols-3", 4: "sm:grid-cols-2 xl:grid-cols-4" }[cols];
  return (
    <div dir="ltr">
      <h3 className="font-latin-display display-sm text-green">{title}</h3>
      {note && <p className="mt-1 max-w-2xl font-latin text-sm text-stone">{note}</p>}
      <div className={cn("mt-5 grid gap-6", grid)}>{children}</div>
    </div>
  );
}

/**
 * One example: the component rendered in the page's writing direction, with an
 * English caption naming the component and the props used.
 */
export function Example({ name, props, note, children, surface = "ivory", span, dir, className }: {
  name: string; props?: string; note?: string; children: ReactNode; surface?: "ivory" | "white" | "green" | "bordeaux"; span?: boolean; dir: "ltr" | "rtl"; className?: string;
}) {
  const bg = { ivory: "bg-ivory", white: "bg-white", green: "bg-green text-ivory", bordeaux: "bg-bordeaux text-ivory" }[surface];
  return (
    <figure className={cn("flex flex-col border border-line", span && "sm:col-span-2 xl:col-span-full")}>
      <div dir={dir} className={cn("flex-1 p-6", bg, className)}>{children}</div>
      <figcaption dir="ltr" className="border-t border-line bg-ivory-deep/50 px-4 py-3 text-start font-latin">
        <span className={cn(caption, "block text-green")}>{name}</span>
        {props && <code className="mt-1 block whitespace-pre-wrap text-[11px] leading-relaxed text-stone">{props}</code>}
        {note && <span className="mt-1 block text-xs text-stone/90">{note}</span>}
      </figcaption>
    </figure>
  );
}

/** Text table for tokens that have no useful visual (spacing, z-index, motion…). */
export function TokenTable({ caption: title, head, rows }: { caption: string; head: string[]; rows: Array<Array<ReactNode>> }) {
  return (
    <div dir="ltr" className="overflow-x-auto border border-line bg-white/40 font-latin">
      <table className="w-full text-sm">
        <caption className={cn(caption, "border-b border-line px-4 py-3 text-start text-green")}>{title}</caption>
        <thead>
          <tr className="border-b border-line text-start text-[10px] uppercase tracking-[0.12em] text-stone">
            {head.map((h) => <th key={h} scope="col" className="px-4 py-2 text-start font-normal">{h}</th>)}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => <td key={j} className={cn("px-4 py-2 align-top", j === 0 ? "whitespace-nowrap text-green" : "text-ink/80")}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Colour swatch: the token, its hex and its one job. */
export function Swatch({ token, hex, cls, note }: { token: string; hex: string; cls: string; note?: string }) {
  return (
    <div dir="ltr" className="border border-line font-latin">
      <div className={`h-20 ${cls}`} />
      <div className="px-3 py-2.5">
        <p className={cn(caption, "text-green")}>{token}</p>
        <p className="numeral text-xs text-stone">{hex}</p>
        {note && <p className="mt-1 text-[11px] leading-snug text-stone/80">{note}</p>}
      </div>
    </div>
  );
}

export function Code({ children }: { children: ReactNode }) {
  return <code className="bg-ivory-deep px-1 py-0.5 text-[12px] text-green">{children}</code>;
}
