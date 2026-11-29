"use client";
import { AnimatePresence, motion } from "framer-motion";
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
            <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between py-5 text-start">
              <span className={cn("font-display text-base transition-colors", isOpen ? "text-bordeaux" : "text-green")}>{it.title}</span>
              <PlusIcon className={cn("h-4 w-4 text-gold transition-transform duration-500", isOpen && "rotate-45")} />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                  <div className="pb-6 text-sm leading-relaxed text-ink/80">{it.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
