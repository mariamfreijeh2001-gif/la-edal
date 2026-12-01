"use client";
import Link from "next/link";
import { useActionState } from "react";
import { subscribeNewsletter, type NewsletterState } from "@/features/newsletter/actions";
import { useI18n } from "@/components/providers/I18nProvider";
import { href } from "@/lib/i18n/config";

/** A hairline band with one field and one button. No monogram, no colour field. */
export function Newsletter() {
  const { locale, dict } = useI18n();
  const [state, action, pending] = useActionState<NewsletterState, FormData>(subscribeNewsletter, { status: "idle" });

  return (
    <section className="border-t border-line bg-ivory-deep/60">
      <div className="container-edel grid gap-8 py-14 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-5">
          <h2 className="display-md text-green">{dict.home.newsletterTitle}</h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-stone">{dict.home.newsletterBody}</p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          {state.status === "success" ? (
            <p role="status" className="prose-edel text-green">{dict.home.newsletterSuccess}</p>
          ) : (
            <form action={action} noValidate>
              <input type="hidden" name="locale" value={locale} />
              <div className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="newsletter-email" className="sr-only">{dict.common.emailPlaceholder}</label>
                <input id="newsletter-email" name="email" type="email" autoComplete="email" defaultValue={state.status === "error" ? state.email : undefined} placeholder={dict.common.emailPlaceholder} className="field sm:flex-1" />
                <button type="submit" disabled={pending} className="btn-primary whitespace-nowrap">{pending ? dict.common.loading : dict.common.join}</button>
              </div>
              <label className="mt-4 flex min-h-11 items-start gap-3 text-xs text-stone">
                <input type="checkbox" name="consent" className="mt-0.5 h-4 w-4 shrink-0 appearance-none border border-line bg-white checked:border-green checked:bg-green" />
                <span>{dict.home.newsletterConsent} <Link href={href(locale, "/privacy")} className="underline underline-offset-4 hover:text-bordeaux">{dict.home.newsletterPrivacy}</Link>.</span>
              </label>
              {state.status === "error" && <p role="alert" className="mt-3 text-xs text-danger">{dict.home.newsletterError}</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
