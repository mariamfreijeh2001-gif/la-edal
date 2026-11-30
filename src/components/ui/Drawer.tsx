"use client";
import { useEffect, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { CloseIcon } from "@/components/icons";

/**
 * Side drawer (bag, navigation, filters). CSS transitions only; stays mounted
 * so it can animate closed. Locks body scroll while open and closes on Escape.
 * `side` is logical: "end" slides from the inline end (right in LTR, left in RTL).
 */
export function Drawer({ open, onClose, side = "end", title, children, footer, label, closeLabel = "Close", widthClass = "w-full max-w-md" }: {
  open: boolean; onClose: () => void; side?: "start" | "end"; title?: ReactNode; children: ReactNode; footer?: ReactNode; label: string; closeLabel?: string; widthClass?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open, onClose]);

  const closedTransform = side === "end" ? "translate-x-full rtl:-translate-x-full" : "-translate-x-full rtl:translate-x-full";
  return (
    <>
      <button type="button" aria-label={closeLabel} tabIndex={-1} aria-hidden={!open} onClick={onClose} className={cn("drawer-backdrop", open ? "opacity-100" : "pointer-events-none opacity-0")} />
      <aside
        role="dialog" aria-modal="true" aria-label={label} aria-hidden={!open}
        className={cn("drawer-panel fixed inset-y-0 z-drawer flex flex-col bg-ivory shadow-drawer", side === "end" ? "end-0" : "start-0", widthClass, open ? "is-open translate-x-0" : cn("invisible", closedTransform))}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <div className="font-display text-xl text-green">{title}</div>
          <button type="button" aria-label={closeLabel} onClick={onClose} className="-me-2 p-2 text-green transition-colors hover:text-bordeaux"><CloseIcon className="h-6 w-6" /></button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>
        {footer && <div className="border-t border-line px-6 py-6">{footer}</div>}
      </aside>
    </>
  );
}
