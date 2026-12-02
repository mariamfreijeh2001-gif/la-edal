import { formatPrice } from "@/lib/utils";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function PageTitle({ title, eyebrow, action }: { title: string; eyebrow?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
      <div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h1 className="mt-1 font-display text-3xl text-green">{title}</h1></div>
      {action}
    </div>
  );
}

export function Card({ title, children, className }: { title?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("border border-line bg-white/60 p-6", className)}>
      {title && <h2 className="mb-5 font-display text-lg text-green">{title}</h2>}
      {children}
    </section>
  );
}

export function Stat({ label, value, hint, tone = "green" }: { label: string; value: string | number; hint?: string; tone?: "green" | "bordeaux" | "gold" }) {
  const tones = { green: "border-green/30", bordeaux: "border-bordeaux/40", gold: "border-gold/60" };
  return (
    <div className={cn("border-t-2 bg-white/60 p-5", tones[tone])}>
      <p className="text-[11px] uppercase tracking-[0.18em] text-stone">{label}</p>
      <p className="mt-2 font-display text-3xl text-green">{value}</p>
      {hint && <p className="mt-1 text-xs text-stone">{hint}</p>}
    </div>
  );
}

export function Table({ head, children }: { head: string[]; children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto border border-line bg-white/60">
      <table className="w-full text-sm">
        <thead><tr className="border-b border-line bg-ivory-deep/60">{head.map((h, i) => <th key={i} className="px-4 py-3 text-start text-[11px] font-normal uppercase tracking-[0.16em] text-stone">{h}</th>)}</tr></thead>
        <tbody className="divide-y divide-line">{children}</tbody>
      </table>
    </div>
  );
}

export const Td = ({ children, className, colSpan }: { children: React.ReactNode; className?: string; colSpan?: number }) => <td colSpan={colSpan} className={cn("px-4 py-3 align-middle", className)}>{children}</td>;

export function Badge({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "green" | "gold" | "bordeaux" }) {
  const tones = { neutral: "bg-ivory-deep text-stone", green: "bg-green/10 text-green", gold: "bg-gold/20 text-green", bordeaux: "bg-bordeaux/10 text-bordeaux" };
  return <span className={cn("inline-block rounded-sm px-2 py-0.5 text-[10px] uppercase tracking-[0.14em]", tones[tone])}>{children}</span>;
}

export function Input({ label, name, defaultValue, type = "text", hint, required, className, step }: { label: string; name: string; defaultValue?: string | number; type?: string; hint?: string; required?: boolean; className?: string; step?: string }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="field-label">{label}</label>
      <input id={name} name={name} type={type} defaultValue={defaultValue} required={required} step={step} dir={className?.includes("font-arabic") ? "rtl" : undefined} className="field" />
      {hint && <p className="mt-1 text-xs text-stone">{hint}</p>}
    </div>
  );
}

export function Textarea({ label, name, defaultValue, rows = 4, hint, className, mono }: { label: string; name: string; defaultValue?: string; rows?: number; hint?: string; className?: string; mono?: boolean }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="field-label">{label}</label>
      <textarea id={name} name={name} defaultValue={defaultValue} rows={rows} dir={className?.includes("font-arabic") ? "rtl" : undefined} className={cn("field", mono && "font-mono text-xs")} />
      {hint && <p className="mt-1 text-xs text-stone">{hint}</p>}
    </div>
  );
}

export function Checkbox({ label, name, defaultChecked, value }: { label: string; name: string; defaultChecked?: boolean; value?: string }) {
  return <label className="flex items-center gap-2 text-sm text-ink/80"><input type="checkbox" name={name} value={value} defaultChecked={defaultChecked} className="accent-green" />{label}</label>;
}

export function LinkButton({ href, children, variant = "primary" }: { href: string; children: React.ReactNode; variant?: "primary" | "outline" }) {
  return <Link href={href} className={variant === "primary" ? "btn-primary" : "btn-outline"}>{children}</Link>;
}

export const orderTone = (s: string): "neutral" | "green" | "gold" | "bordeaux" =>
  s === "delivered" ? "green" : s === "cancelled" || s === "refunded" ? "bordeaux" : s === "pending" ? "gold" : "neutral";

export const money = (n: number) => formatPrice(n, "en");
export const when = (iso: string) => new Date(iso).toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
