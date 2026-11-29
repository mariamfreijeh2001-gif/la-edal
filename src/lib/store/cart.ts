"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine, Size } from "@/lib/types";

export interface BagLine extends CartLine {
  name: { en: string; ar: string };
  colorName: { en: string; ar: string };
  colorHex?: string;
  price: number;
  image: string;
  maxQty: number;
}

interface CartState {
  lines: BagLine[];
  isOpen: boolean;
  lastAdded: string | null;
  hydrated: boolean;
  open: () => void;
  close: () => void;
  add: (line: Omit<BagLine, "quantity"> & { quantity?: number }) => void;
  remove: (variantId: string) => void;
  setQuantity: (variantId: string, quantity: number) => void;
  clear: () => void;
  setHydrated: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      lastAdded: null,
      hydrated: false,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      add: (line) =>
        set((state) => {
          const qty = line.quantity ?? 1;
          const existing = state.lines.find((l) => l.variantId === line.variantId);
          const lines = existing
            ? state.lines.map((l) => (l.variantId === line.variantId ? { ...l, quantity: Math.min(l.maxQty, l.quantity + qty) } : l))
            : [...state.lines, { ...line, quantity: Math.min(line.maxQty, qty) }];
          return { lines, isOpen: true, lastAdded: line.variantId };
        }),
      remove: (variantId) => set((state) => ({ lines: state.lines.filter((l) => l.variantId !== variantId) })),
      setQuantity: (variantId, quantity) =>
        set((state) => ({
          lines: quantity <= 0
            ? state.lines.filter((l) => l.variantId !== variantId)
            : state.lines.map((l) => (l.variantId === variantId ? { ...l, quantity: Math.min(l.maxQty, quantity) } : l)),
        })),
      clear: () => set({ lines: [], lastAdded: null }),
      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: "la-edel-bag",
      partialize: (s) => ({ lines: s.lines }),
      onRehydrateStorage: () => (state) => state?.setHydrated(),
    },
  ),
);

export const selectCount = (s: CartState) => s.lines.reduce((n, l) => n + l.quantity, 0);
export const selectSubtotal = (s: CartState) => s.lines.reduce((n, l) => n + l.quantity * l.price, 0);
export const sizeLabel = (size: Size) => size;
