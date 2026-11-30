"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CloseIcon, SearchIcon } from "@/components/icons";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useBackToClose } from "@/hooks/useBackToClose";
import { useScrollLock } from "@/hooks/useScrollLock";
import { Price } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";

type Hit = { slug: string; name: string; color: string; price: number; image: string; category: string };

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { locale, dict } = useI18n();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [loading, setLoading] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => { if (open) { try { setRecent(JSON.parse(localStorage.getItem("la-edel-recent-searches") ?? "[]")); } catch { setRecent([]); } } }, [open]);
  const remember = (term: string) => { try { const next = [term, ...recent.filter((r) => r !== term)].slice(0, 6); localStorage.setItem("la-edel-recent-searches", JSON.stringify(next)); } catch { /* private mode */ } };
  const input = useRef<HTMLInputElement>(null);
  useScrollLock(open);
  useEscapeKey(open, onClose);
  useBackToClose(open, onClose);

  useEffect(() => {
    if (open) setTimeout(() => input.current?.focus(), 60);
    else { setQ(""); setHits([]); }
  }, [open]);

  useEffect(() => {
    if (q.trim().length < 2) { setHits([]); return; }
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}&locale=${locale}`, { signal: ctrl.signal });
        if (res.ok) setHits(await res.json());
      } catch { /* aborted */ } finally { setLoading(false); }
    }, 180);
    return () => { clearTimeout(t); ctrl.abort(); };
  }, [q, locale]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return;
    remember(q.trim());
    router.push(`${href(locale, "/shop")}?q=${encodeURIComponent(q.trim())}`);
    onClose();
  };

  return (
    <div role="dialog" aria-modal="true" aria-label={dict.nav.search} aria-hidden={!open} className={cn("fade-overlay fixed inset-0 z-drawer flex flex-col bg-ivory", open ? "is-open opacity-100" : "invisible opacity-0")}>
      <div className="container-edel flex h-16 items-center justify-end pt-[env(safe-area-inset-top)] lg:h-24">
        <button type="button" aria-label={dict.nav.close} onClick={onClose} tabIndex={open ? 0 : -1} className="p-2 text-green"><CloseIcon className="h-6 w-6" /></button>
      </div>
      <div className="container-edel max-w-3xl flex-1 overflow-y-auto pb-16">
        <form onSubmit={submit} className="flex items-center gap-4 border-b border-green pb-3">
          <SearchIcon className="h-6 w-6 shrink-0 text-green" />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} type="search" autoComplete="off" tabIndex={open ? 0 : -1} placeholder={dict.nav.searchPlaceholder} className="w-full bg-transparent font-body text-xl text-green placeholder:text-stone/60 focus:outline-none sm:font-display sm:text-3xl [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none" />
          <button type="submit" aria-label={dict.nav.search} className="flex h-11 w-11 shrink-0 items-center justify-center text-green sm:hidden"><SearchIcon className="h-5 w-5" /></button>
        </form>
        <p className="mt-3 hidden text-xs text-stone sm:block">{dict.nav.searchHint}</p>
        {q.trim().length < 2 && recent.length > 0 && (
          <div className="mt-8">
            <p className="eyebrow">{dict.nav.recentSearches}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {recent.map((r) => <li key={r}><button type="button" onClick={() => setQ(r)} className="inline-flex min-h-11 items-center border border-line px-4 text-xs text-green hover:border-green">{r}</button></li>)}
            </ul>
          </div>
        )}
        {q.trim().length < 2 && (
          <div className="mt-8">
            <p className="eyebrow">{dict.nav.shopByCollection}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {[[dict.nav.newArrivals, "/new-arrivals"], [dict.nav.evening, "/evening-dresses"], [dict.nav.occasion, "/occasion-dresses"], [dict.nav.everyday, "/everyday-elegance"], [dict.nav.shopAll, "/shop"]].map(([label, to]) => (
                <li key={to}><Link href={href(locale, to)} onClick={onClose} tabIndex={open ? 0 : -1} className="inline-flex min-h-10 items-center border border-line px-4 text-xs text-green hover:border-green">{label}</Link></li>
              ))}
            </ul>
          </div>
        )}
        <div className="mt-10" aria-live="polite">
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
                  <p className="text-xs text-stone">{h.color} · <Price amount={h.price} locale={locale} /></p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
