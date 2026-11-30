"use client";
import Link from "next/link";
import { useState } from "react";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { supabaseBrowser, isSupabaseBrowserConfigured } from "@/services/supabase/client";
import { Monogram } from "@/components/brand/Logo";
import { HeartIcon, TruckIcon, UserIcon } from "@/components/icons";

export function AccountPanel() {
  const { locale, dict } = useI18n();
  const configured = isSupabaseBrowserConfigured();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signIn = async (e: React.FormEvent) => {
    e.preventDefault();
    const sb = supabaseBrowser();
    if (!sb) return;
    const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: `${window.location.origin}/${locale}/account` } });
    if (error) setError(error.message); else setSent(true);
  };

  return (
    <section className="container-edel py-12 lg:py-20">
      <div className="grid gap-12 lg:grid-cols-[420px_1fr] lg:gap-20">
        <div className="border border-line bg-white/50 p-8 lg:p-10">
          <Monogram className="h-12 w-12 text-gold" />
          <h2 className="mt-6 font-display text-2xl text-green">{dict.account.welcome}</h2>
          <p className="mt-3 text-sm leading-relaxed text-stone">{dict.account.body}</p>
          {configured ? (
            sent ? (
              <p className="mt-8 text-sm text-green">{dict.account.sent}</p>
            ) : (
              <form onSubmit={signIn} className="mt-8 space-y-4">
                <div>
                  <label htmlFor="acc-email" className="field-label">{dict.account.email}</label>
                  <input id="acc-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="field" />
                </div>
                {error && <p className="text-xs text-bordeaux">{error}</p>}
                <button type="submit" className="btn-primary w-full">{dict.account.signIn}</button>
              </form>
            )
          ) : (
            <>
              <div className="mt-8 space-y-4 opacity-60" aria-hidden>
                <div><span className="field-label">{dict.account.email}</span><div className="field h-11" /></div>
                <div><span className="field-label">{dict.account.password}</span><div className="field h-11" /></div>
                <div className="btn-primary w-full">{dict.account.signIn}</div>
              </div>
              <p className="mt-5 text-xs leading-relaxed text-stone">{dict.account.notConfigured}</p>
            </>
          )}
        </div>
        <div className="grid gap-6 sm:grid-cols-3 lg:content-start">
          {[
            { icon: TruckIcon, title: dict.tracking.title, body: dict.tracking.body, to: "/order-tracking" },
            { icon: HeartIcon, title: dict.account.wishlist, body: dict.wishlist.emptyHint, to: "/wishlist" },
            { icon: UserIcon, title: dict.contact.detailsTitle, body: dict.contact.body, to: "/contact" },
          ].map((c) => (
            <Link key={c.to} href={href(locale, c.to)} className="group border border-line p-6 transition-colors hover:border-green">
              <c.icon className="h-6 w-6 text-gold" />
              <h3 className="mt-5 font-display text-lg text-green">{c.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-stone">{c.body}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
