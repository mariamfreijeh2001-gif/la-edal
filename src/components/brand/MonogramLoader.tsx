"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Monogram } from "./Logo";

/** Signature loading state: the LE monogram breathing in gold on ivory. */
export function MonogramLoader({ label = "LA EDEL is loading", fullscreen = true }: { label?: string; fullscreen?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <div role="status" aria-label={label} className={fullscreen ? "flex min-h-[60vh] items-center justify-center" : "flex items-center justify-center py-16"}>
      <motion.div
        className="text-gold"
        initial={{ opacity: 0.35, scale: 0.96 }}
        animate={reduce ? { opacity: 1 } : { opacity: [0.35, 1, 0.35], scale: [0.96, 1, 0.96] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <Monogram className="h-14 w-14" />
      </motion.div>
    </div>
  );
}
