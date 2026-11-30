import Link from "next/link";
import { ChevronRight } from "@/components/icons";

/** Full trail from `md` up; on phones only the parent link, so it never wraps above a gallery. */
export function Breadcrumbs({ items, light = false }: { items: Array<{ label: string; href?: string }>; light?: boolean }) {
  const parent = [...items].reverse().find((it, i) => i > 0 && it.href) ?? items.find((it) => it.href);
  const tone = light ? "text-ivory/70" : "text-stone";
  const hover = light ? "hover:text-gold-soft" : "hover:text-bordeaux";
  return (
    <nav aria-label="Breadcrumb" className={`text-[11px] uppercase tracking-[0.16em] [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-xs ${tone}`}>
      {parent?.href && (
        <Link href={parent.href} className={`inline-flex items-center gap-2 md:hidden ${hover}`}>
          <ChevronRight className="h-3 w-3 rotate-180 opacity-60 [dir=rtl]_&:rotate-0" />{parent.label}
        </Link>
      )}
      <ol className="hidden flex-wrap items-center gap-2 md:flex">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <ChevronRight className="h-3 w-3 opacity-60 [dir=rtl]_&:rotate-180" />}
            {it.href ? <Link href={it.href} className={`transition-colors ${hover}`}>{it.label}</Link> : <span aria-current="page" className={light ? "text-ivory" : "text-green"}>{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
