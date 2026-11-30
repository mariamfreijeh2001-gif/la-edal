"use client";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { CloseIcon } from "@/components/icons";
import { useEscapeKey, useFocusTrap, useScrollLock } from "@/hooks";

/**
 * Side drawer (bag, navigation, filters). CSS transitions only; stays mounted
 * so it can animate closed. Locks body scroll, traps focus and closes on Escape.
 * `side` is logical: "end" slides from the inline end (right in LTR, left in RTL);
 * "bottom" is the phone sheet: full width, rises from the bottom, capped at
 * `heightClass`, with a hairline handle and the safe-area inset respected.
 */
export function Drawer({ open, onClose, side = "end", title, children, footer, label, closeLabel = "Close", widthClass = "w-full max-w-md", heightClass = "max-h-[88svh]" }: {
  open: boolean; onClose: () => void; side?: "start" | "end" | "bottom"; title?: ReactNode; children: ReactNode; footer?: ReactNode; label: string; closeLabel?: string; widthClass?: string; heightClass?: string;
}) {
  const panel = useRef<HTMLElement>(null);
  useScrollLock(open);
  useEscapeKey(open, onClose);
  useFocusTrap(panel, open);

  const closedTransform = side === "bottom" ? "translate-y-full" : side === "end" ? "translate-x-full rtl:-translate-x-full" : "-translate-x-full rtl:translate-x-full";
  const sheet = side === "bottom";
  return (
    <>
      <button type="button" aria-label={closeLabel} tabIndex={-1} aria-hidden={!open} onClick={onClose} className={cn("drawer-backdrop", open ? "opacity-100" : "pointer-events-none opacity-0")} />
      <aside
        ref={panel} tabIndex={-1}
        role="dialog" aria-modal="true" aria-label={label} aria-hidden={!open}
        className={cn("drawer-panel fixed z-drawer flex flex-col bg-ivory shadow-drawer", sheet ? cn("inset-x-0 bottom-0 w-full pb-[env(safe-area-inset-bottom)]", heightClass) : cn("inset-y-0", side === "end" ? "end-0" : "start-0", widthClass), open ? cn("is-open", sheet ? "translate-y-0" : "translate-x-0") : cn("invisible", closedTransform))}
      >
        {sheet && <span aria-hidden className="mx-auto mt-3 block h-px w-10 bg-gold" />}
        <div className={cn("flex items-center justify-between border-b border-line px-6", sheet ? "py-4" : "py-5")}>
          <div className="font-display text-xl text-green">{title}</div>
          <button type="button" aria-label={closeLabel} onClick={onClose} className="-me-2 p-2 text-green transition-colors hover:text-bordeaux"><CloseIcon className="h-6 w-6" /></button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>
        {footer && <div className="border-t border-line px-6 py-6">{footer}</div>}
      </aside>
    </>
  );
}
