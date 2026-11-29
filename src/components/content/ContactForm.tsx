"use client";
import { useActionState } from "react";
import { motion } from "framer-motion";
import { sendEnquiry, type ContactState } from "@/app/actions/contact";
import { useI18n } from "@/components/providers/I18nProvider";
import { cn } from "@/lib/utils";
import { Monogram } from "@/components/brand/Logo";

export function ContactForm() {
  const { locale, dict } = useI18n();
  const [state, action, pending] = useActionState<ContactState, FormData>(sendEnquiry, { status: "idle" });
  const err = (k: string) => (state.status === "error" && state.fieldErrors?.[k] ? (state.fieldErrors[k] === "invalidEmail" ? dict.checkout.fields.invalidEmail : dict.checkout.fields.requiredField) : null);
  const subjects = Object.entries(dict.contact.subjects);

  if (state.status === "success") {
    return (
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center border border-gold/50 bg-white/50 px-8 py-16 text-center">
        <Monogram className="h-12 w-12 text-gold" />
        <p role="status" className="mt-6 font-display text-xl text-green">{dict.contact.success}</p>
      </motion.div>
    );
  }
  const F = ({ name, label, type = "text", required = true, as = "input", children }: { name: string; label: string; type?: string; required?: boolean; as?: "input" | "textarea" | "select"; children?: React.ReactNode }) => {
    const e = err(name);
    const cls = cn("field", e && "border-bordeaux");
    return (
      <div className={as === "textarea" || name === "subject" || name === "orderNumber" ? "" : ""}>
        <label htmlFor={`ct-${name}`} className="field-label">{label}{!required && <span className="ms-2 normal-case tracking-normal text-stone">({dict.common.optional})</span>}</label>
        {as === "textarea" ? <textarea id={`ct-${name}`} name={name} rows={6} required={required} className={cn(cls, "resize-none")} />
          : as === "select" ? <select id={`ct-${name}`} name={name} required={required} className={cls} defaultValue="">{children}</select>
          : <input id={`ct-${name}`} name={name} type={type} required={required} className={cls} />}
        {e && <p className="mt-1.5 text-xs text-bordeaux">{e}</p>}
      </div>
    );
  };
  return (
    <form action={action} noValidate className="grid gap-5 sm:grid-cols-2">
      <input type="hidden" name="locale" value={locale} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <F name="fullName" label={dict.contact.fullName} />
      <F name="email" label={dict.contact.email} type="email" />
      <F name="phone" label={dict.contact.phone} type="tel" />
      <F name="subject" label={dict.contact.subject} as="select">
        <option value="" disabled>—</option>
        {subjects.map(([k, v]) => <option key={k} value={v}>{v}</option>)}
      </F>
      <div className="sm:col-span-2"><F name="orderNumber" label={dict.contact.orderNumber} required={false} /></div>
      <div className="sm:col-span-2"><F name="message" label={dict.contact.message} as="textarea" /></div>
      {state.status === "error" && <p role="alert" className="text-sm text-bordeaux sm:col-span-2">{dict.contact.error}</p>}
      <div className="sm:col-span-2"><button type="submit" disabled={pending} className="btn-primary">{pending ? dict.contact.sending : dict.contact.send}</button></div>
    </form>
  );
}
