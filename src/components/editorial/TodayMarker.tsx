"use client";
import { useEffect, useState } from "react";

/**
 * A small mark on the season line where today falls, placed in the browser
 * so a built page never shows a stale day. The season runs from 1 October.
 */
export function TodayMarker({ label }: { label: string }) {
  const [at, setAt] = useState<number | null>(null);
  useEffect(() => {
    const now = new Date();
    const year = now.getMonth() >= 9 ? now.getFullYear() : now.getFullYear() - 1;
    const start = new Date(year, 9, 1).getTime();
    const end = new Date(year + 1, 9, 1).getTime();
    setAt(Math.min(0.995, Math.max(0.005, (now.getTime() - start) / (end - start))));
  }, []);
  if (at === null) return null;
  return (
    <span className="absolute top-1/2 z-10 -translate-x-1/2 rtl:translate-x-1/2" style={{ insetInlineStart: `${at * 100}%` }} aria-label={label}>
      <span className="block h-3 w-3 -translate-y-1/2 rounded-full bg-bordeaux ring-4 ring-green" />
      <span className="caps-xs absolute start-1/2 -top-7 -translate-x-1/2 whitespace-nowrap text-bordeaux rtl:translate-x-1/2">{label}</span>
    </span>
  );
}
