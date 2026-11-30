"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useCart } from "@/features/cart/store";

const BagDrawer = dynamic(() => import("@/features/cart/components/BagDrawer").then((m) => m.BagDrawer), { ssr: false });

/** Loads the bag drawer only after it is first opened. */
export function LazyBagDrawer() {
  const isOpen = useCart((s) => s.isOpen);
  const [ever, setEver] = useState(false);
  useEffect(() => { if (isOpen) setEver(true); }, [isOpen]);
  return isOpen || ever ? <BagDrawer /> : null;
}
