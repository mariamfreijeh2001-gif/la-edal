"use client";
import { create } from "zustand";
import { useEffect } from "react";
import { CheckIcon, CloseIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

interface Toast { id: number; message: string; tone?: "success" | "info" | "danger" }
interface ToastState { toasts: Toast[]; push: (message: string, tone?: Toast["tone"]) => void; dismiss: (id: number) => void }

/** Quiet notifications (added to bag, saved, errors). */
export const useToast = create<ToastState>((set) => ({
  toasts: [],
  push: (message, tone = "success") => set((s) => ({ toasts: [...s.toasts, { id: Date.now() + Math.random(), message, tone }] })),
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

export function Toaster() {
  const { toasts, dismiss } = useToast();
  useEffect(() => {
    if (!toasts.length) return;
    const t = setTimeout(() => dismiss(toasts[0].id), 3200);
    return () => clearTimeout(t);
  }, [toasts, dismiss]);
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-lightbox flex flex-col items-center gap-2 px-4" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={cn("pointer-events-auto flex animate-fade-up items-center gap-3 border px-4 py-3 text-sm shadow-drawer", t.tone === "danger" ? "border-bordeaux/40 bg-ivory text-bordeaux" : "border-gold/50 bg-green text-ivory")}>
          <CheckIcon className="h-4 w-4 text-gold" />
          <span>{t.message}</span>
          <button type="button" aria-label="Dismiss" onClick={() => dismiss(t.id)} className="-me-1 p-1 opacity-70 hover:opacity-100"><CloseIcon className="h-4 w-4" /></button>
        </div>
      ))}
    </div>
  );
}
