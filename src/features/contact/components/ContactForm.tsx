"use client";
import { useActionState, useEffect } from "react";
import { sendEnquiry, type ContactState } from "@/features/contact/actions";
import { useI18n } from "@/components/providers/I18nProvider";
import { Input, Select, Textarea } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { Monogram } from "@/components/brand/Logo";

export function ContactForm() {
  const { locale, dict } = useI18n();
  const [state, action, pending] = useActionState<ContactState, FormData>(sendEnquiry, { status: "idle" });
  const err = (k: string) => {
    const code = state.status === "error" ? state.fieldErrors?.[k] : undefined;
    if (!code) return null;
    return code === "invalidEmail" ? dict.checkout.fields.invalidEmail : code === "shortMessage" ? dict.contact.shortMessage : dict.checkout.fields.requiredField;
  };
  const v = (state.status === "error" && state.values) || {};
  useEffect(() => {
    if (state.status !== "error") return;
    const target = document.querySelector<HTMLElement>('[aria-invalid="true"]');
    target?.scrollIntoView({ behavior: "smooth", block: "center" });
    target?.focus({ preventScroll: true });
  }, [state]);
  const subjects = Object.entries(dict.contact.subjects);

  if (state.status === "success") {
    return (
      <div className="flex animate-fade-up flex-col items-center border border-gold/50 bg-white/50 px-8 py-16 text-center motion-reduce:animate-none">
        <Monogram className="h-12 w-12 text-gold" />
        <p role="status" className="mt-6 font-display text-xl text-green">{dict.contact.success}</p>
      </div>
    );
  }
  return (
    <form action={action} noValidate className="grid gap-5 sm:grid-cols-2">
      <input type="hidden" name="locale" value={locale} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <Input id="ct-fullName" name="fullName" defaultValue={v.fullName} required label={dict.contact.fullName} error={err("fullName")} />
      <Input id="ct-email" name="email" defaultValue={v.email} type="email" required label={dict.contact.email} error={err("email")} />
      <Input id="ct-phone" name="phone" defaultValue={v.phone} type="tel" required label={dict.contact.phone} error={err("phone")} />
      <Select id="ct-subject" name="subject" required label={dict.contact.subject} error={err("subject")} defaultValue={v.subject ?? ""}>
        <option value="" disabled>—</option>
        {subjects.map(([k, v]) => <option key={k} value={v}>{v}</option>)}
      </Select>
      <Input id="ct-orderNumber" name="orderNumber" defaultValue={v.orderNumber} label={dict.contact.orderNumber} optionalLabel={dict.common.optional} className="sm:col-span-2" />
      <Textarea id="ct-message" name="message" defaultValue={v.message} rows={6} required label={dict.contact.message} error={err("message")} className="sm:col-span-2" />
      {state.status === "error" && <p role="alert" className="text-sm text-bordeaux sm:col-span-2">{dict.contact.error}</p>}
      <div className="sm:col-span-2"><Button type="submit" loading={pending}>{pending ? dict.contact.sending : dict.contact.send}</Button></div>
    </form>
  );
}
