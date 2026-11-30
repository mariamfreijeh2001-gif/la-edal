"use client";
import Link from "next/link";
import { useActionState } from "react";
import { subscribeNewsletter, type NewsletterState } from "@/features/newsletter/actions";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";
import { Monogram } from "@/components/brand/Logo";
import { Reveal } from "@/components/motion/Reveal";

export function Newsletter() {
  const { locale, dict } = useI18n();
  const [state, action, pending] = useActionState<NewsletterState, FormData>(subscribeNewsletter, { status: "idle" });

  return (
    <section className="bg-bordeaux text-ivory">
      <div className="container-edel py-20 lg:py-28">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Monogram className="mx-auto h-12 w-12 text-gold" />
          <h2 className="display-md mt-6 text-ivory">{dict.home.newsletterTitle}</h2>
          <p className="mt-4 text-base leading-relaxed text-ivory/80">{dict.home.newsletterBody}</p>
          {state.status === "success" ? (
            <p role="status" className="mt-10 font-display text-lg text-gold-soft">{dict.home.newsletterSuccess}</p>
          ) : (
            <form action={action} className="mt-10" noValidate>
              <input type="hidden" name="locale" value={locale} />
              <div className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="newsletter-email" className="sr-only">{dict.common.emailPlaceholder}</label>
                <input
                  id="newsletter-email" name="email" type="email" defaultValue={state.status === "error" ? state.email : undefined} placeholder={dict.common.emailPlaceholder}
                  className="w-full border border-gold/50 bg-transparent px-5 py-3.5 text-sm text-ivory placeholder:text-ivory/60 focus:border-gold focus:outline-none"
                />
                <button type="submit" disabled={pending} className="btn-outline-light whitespace-nowrap">{pending ? dict.common.loading : dict.common.join}</button>
              </div>
              <label className="mt-3 flex min-h-11 items-center justify-center gap-3 text-xs text-ivory/75">
                <input type="checkbox" name="consent" className="h-5 w-5 shrink-0 appearance-none border border-ivory/60 bg-transparent checked:border-gold checked:bg-gold" />
                <span>{dict.home.newsletterConsent} <Link href={href(locale, "/privacy")} className="underline underline-offset-4 hover:text-gold-soft">{dict.home.newsletterPrivacy}</Link>.</span>
              </label>
              {state.status === "error" && <p role="alert" className="mt-3 text-xs text-gold-soft">{dict.home.newsletterError}</p>}
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
