"use client";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CloseIcon, SearchIcon } from "@/components/icons";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { formatPrice } from "@/lib/utils";

type Hit = { slug: string; name: string; color: string; price: number; image: string; category: string };

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { locale, dict } = useI18n();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [loading, setLoading] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => input.current?.focus(), 50);
    else { setQ(""); setHits([]); }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (q.trim().length < 2) { setHits([]); return; }
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}&locale=${locale}`, { signal: ctrl.signal });
        setHits(await res.json());
      } catch { /* aborted */ } finally { setLoading(false); }
    }, 180);
    return () => { clearTimeout(t); ctrl.abort(); };
  }, [q, locale]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return;
    router.push(`${href(locale, "/shop")}?q=${encodeURIComponent(q.trim())}`);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog" aria-modal="true" aria-label={dict.nav.search}
          className="fixed inset-0 z-50 flex flex-col bg-ivory"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
        >
          <div className="container-edel flex h-[72px] items-center justify-end lg:h-24">
            <button type="button" aria-label={dict.nav.close} onClick={onClose} className="p-2 text-green"><CloseIcon className="h-6 w-6" /></button>
          </div>
          <div className="container-edel max-w-3xl flex-1 overflow-y-auto pb-16">
            <form onSubmit={submit} className="flex items-center gap-4 border-b border-green pb-3">
              <SearchIcon className="h-6 w-6 shrink-0 text-green" />
              <input
                ref={input} value={q} onChange={(e) => setQ(e.target.value)} type="search" autoComplete="off"
                placeholder={dict.nav.searchPlaceholder}
                className="w-full bg-transparent font-display text-2xl text-green placeholder:text-stone/60 focus:outline-none sm:text-3xl"
              />
            </form>
            <p className="mt-3 text-xs text-stone">{dict.nav.searchHint}</p>
            <div className="mt-10">
              {loading && <p className="text-sm text-stone">{dict.common.loading}</p>}
              {!loading && q.trim().length >= 2 && hits.length === 0 && <p className="text-sm text-stone">{dict.nav.noResults}</p>}
              <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3">
                {hits.map((h) => (
                  <li key={h.slug}>
                    <Link href={href(locale, `/products/${h.slug}`)} onClick={onClose} className="group block">
                      <div className="relative aspect-[3/4] overflow-hidden bg-ivory-deep">
                        <Image src={h.image} alt={h.name} fill sizes="(max-width: 640px) 50vw, 240px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                      </div>
                      <p className="mt-3 font-display text-sm text-green">{h.name}</p>
                      <p className="text-xs text-stone">{h.color} · <span className="font-latin">{formatPrice(h.price, locale)}</span></p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
