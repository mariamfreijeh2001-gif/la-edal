"use client";
import { create } from "zustand";

/**
 * Global overlay state shared by the header and the phone tab bar, so the
 * search overlay can be opened from either place.
 */
interface OverlayState { searchOpen: boolean; openSearch: () => void; closeSearch: () => void }
export const useOverlays = create<OverlayState>((set) => ({
  searchOpen: false,
  openSearch: () => set({ searchOpen: true }),
  closeSearch: () => set({ searchOpen: false }),
}));
