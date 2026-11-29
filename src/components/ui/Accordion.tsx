"use client";
import { useState, type ReactNode } from "react";
import { PlusIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

export function Accordion({ items, defaultOpen = 0 }: { items: Array<{ title: string; content: ReactNode }>; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button type="button" aria-expanded={isOpen} aria-controls={`acc-${i}`} onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between py-5 text-start">
              <span className={cn("font-display text-base transition-colors", isOpen ? "text-bordeaux" : "text-green")}>{it.title}</span>
              <PlusIcon className={cn("h-4 w-4 text-gold transition-transform duration-500", isOpen && "rotate-45")} />
            </button>
            <div id={`acc-${i}`} className="grid transition-[grid-template-rows] duration-500 ease-[var(--ease-luxe)]" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
              <div className="overflow-hidden">
                <div className={cn("pb-6 text-sm leading-relaxed text-ink/80 transition-opacity duration-500", isOpen ? "opacity-100" : "opacity-0")}>{it.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
