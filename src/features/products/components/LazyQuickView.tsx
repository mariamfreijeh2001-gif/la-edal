"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useQuickView } from "@/features/products/store/quick-view";

const QuickView = dynamic(() => import("@/features/products/components/QuickView").then((m) => m.QuickView), { ssr: false });

/** Loads the quick-view modal (and its animation library) only after it is first opened. */
export function LazyQuickView() {
  const product = useQuickView((s) => s.product);
  const [ever, setEver] = useState(false);
  useEffect(() => { if (product) setEver(true); }, [product]);
  return product || ever ? <QuickView /> : null;
}
