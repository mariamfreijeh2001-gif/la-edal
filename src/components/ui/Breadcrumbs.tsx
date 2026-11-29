import Link from "next/link";
import { ChevronRight } from "@/components/icons";

export function Breadcrumbs({ items, light = false }: { items: Array<{ label: string; href?: string }>; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`text-[11px] uppercase tracking-[0.16em] [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-xs ${light ? "text-ivory/70" : "text-stone"}`}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <ChevronRight className="h-3 w-3 opacity-60 [dir=rtl]_&:rotate-180" />}
            {it.href ? <Link href={it.href} className={`transition-colors ${light ? "hover:text-gold-soft" : "hover:text-bordeaux"}`}>{it.label}</Link> : <span aria-current="page" className={light ? "text-ivory" : "text-green"}>{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
