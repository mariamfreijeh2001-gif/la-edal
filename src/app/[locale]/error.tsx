"use client";
import { useEffect } from "react";
import { ErrorState } from "@/components/ui/States";
import { Button } from "@/components/ui/Button";
import { useI18n } from "@/components/providers/I18nProvider";

export default function LocaleError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { dict } = useI18n();
  useEffect(() => { console.error(JSON.stringify({ level: "error", event: "route.error", message: error.message, digest: error.digest })); }, [error]);
  return (
    <section className="container-edel py-20">
      <ErrorState title={dict.errors.somethingWrong} hint={dict.errors.notFoundBody} action={<Button variant="outline" onClick={reset}>{dict.errors.tryAgain}</Button>} />
    </section>
  );
}
