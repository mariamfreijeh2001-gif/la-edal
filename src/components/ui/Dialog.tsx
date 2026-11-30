"use client";
import { useEffect, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { CloseIcon } from "@/components/icons";

/** Centred modal (quick view, confirmations). CSS transitions, body scroll lock, Escape to close. */
export function Dialog({ open, onClose, label, children, closeLabel = "Close", className }: { open: boolean; onClose: () => void; label: string; children: ReactNode; closeLabel?: string; className?: string }) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open, onClose]);
  return (
    <div className={cn("fade-overlay fixed inset-0 z-modal flex items-end justify-center sm:items-center sm:p-6", open ? "is-open opacity-100" : "invisible opacity-0")} aria-hidden={!open}>
      <button type="button" aria-label={closeLabel} tabIndex={-1} className="absolute inset-0 bg-green-deep/60 backdrop-blur-[2px]" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-label={label} className={cn("gold-frame relative w-full max-w-4xl bg-ivory transition-transform duration-500 ease-[var(--ease-luxe)]", open ? "translate-y-0" : "translate-y-6", className)}>
        <button type="button" aria-label={closeLabel} onClick={onClose} className="absolute end-3 top-3 z-10 rounded-full bg-ivory/80 p-2 text-green"><CloseIcon className="h-5 w-5" /></button>
        {children}
      </div>
    </div>
  );
}
