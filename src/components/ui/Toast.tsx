"use client";
import { create } from "zustand";
import { useEffect } from "react";
import { CheckIcon, CloseIcon } from "@/components/icons";
import { Monogram } from "@/components/brand/Logo";
import { useI18n } from "@/components/providers/I18nProvider";
import { cn } from "@/lib/utils";

interface Toast { id: number; message: string; tone?: "success" | "info" | "danger" }
interface ToastState { toasts: Toast[]; push: (message: string, tone?: Toast["tone"]) => void; dismiss: (id: number) => void }

/** Quiet notifications (added to bag, saved, errors). */
export const useToast = create<ToastState>((set) => ({
  toasts: [],
  // One toast at a time: a new message replaces the previous one instead of stacking over drawers.
  push: (message, tone = "success") => set({ toasts: [{ id: Date.now() + Math.random(), message, tone }] }),
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

const toneClass = {
  success: "border-gold/50 bg-green text-ivory",
  info: "border-line bg-ivory text-green",
  danger: "border-bordeaux/40 bg-ivory text-bordeaux",
} as const;

export function Toaster() {
  const { toasts, dismiss } = useToast();
  const { dict } = useI18n();
  useEffect(() => {
    if (!toasts.length) return;
    const t = setTimeout(() => dismiss(toasts[0].id), 2800);
    return () => clearTimeout(t);
  }, [toasts, dismiss]);
  return (
    <div className="pointer-events-none fixed inset-x-0 z-lightbox flex flex-col items-center gap-2 px-4 max-lg:top-[calc(4rem+env(safe-area-inset-top))] lg:bottom-6" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} role={t.tone === "danger" ? "alert" : undefined} className={cn("pointer-events-auto flex animate-fade-up items-center gap-3 border px-4 py-3 text-sm shadow-drawer", toneClass[t.tone ?? "success"])}>
          {t.tone === "danger" ? <CloseIcon className="h-4 w-4 text-bordeaux" /> : t.tone === "info" ? <Monogram className="h-4 w-4 text-gold" /> : <CheckIcon className="h-4 w-4 text-gold" />}
          <span>{t.message}</span>
          <button type="button" aria-label={dict.nav.close} onClick={() => dismiss(t.id)} className="-me-1 p-1 opacity-70 hover:opacity-100"><CloseIcon className="h-4 w-4" /></button>
        </div>
      ))}
    </div>
  );
}
