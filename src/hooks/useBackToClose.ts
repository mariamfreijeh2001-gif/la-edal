"use client";
import { useEffect, useRef } from "react";

/**
 * While `open`, pushes one history entry so the hardware or gesture Back
 * closes the overlay instead of leaving the page; closing from the UI pops
 * that entry again. Next's router keeps its own state in `history.state`, so
 * the existing state is spread into the new entry.
 */
export function useBackToClose(open: boolean, onClose: () => void) {
  const pushed = useRef(false);
  useEffect(() => {
    if (!open) return;
    window.history.pushState({ ...window.history.state, laedelOverlay: true }, "");
    pushed.current = true;
    const onPop = () => { pushed.current = false; onClose(); };
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      // Closing from the UI leaves the entry in place but unflagged: popping it later is a harmless no-op.
      // Calling history.back() here would race a navigation that closed the overlay (a link tapped inside it).
      if (pushed.current && window.history.state?.laedelOverlay) { pushed.current = false; window.history.replaceState({ ...window.history.state, laedelOverlay: false }, ""); }
    };
  }, [open, onClose]);
}
