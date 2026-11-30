import { forwardRef, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Common = { label: string; hint?: string; error?: string | null; optionalLabel?: string; className?: string; dir?: "rtl" | "ltr" };

function Wrap({ id, label, hint, error, optionalLabel, required, className, children }: Common & { id: string; required?: boolean; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
        {!required && optionalLabel && <span className="ms-2 normal-case tracking-normal text-stone">({optionalLabel})</span>}
      </label>
      {children}
      {error ? <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-bordeaux">{error}</p> : hint ? <p id={`${id}-hint`} className="mt-1.5 text-xs text-stone">{hint}</p> : null}
    </div>
  );
}

export const Input = forwardRef<HTMLInputElement, Common & InputHTMLAttributes<HTMLInputElement> & { id: string }>(function Input({ label, hint, error, optionalLabel, className, dir, id, ...rest }, ref) {
  return (
    <Wrap id={id} label={label} hint={hint} error={error} optionalLabel={optionalLabel} required={rest.required} className={className}>
      <input ref={ref} id={id} dir={dir} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined} className={cn("field", error && "border-bordeaux")} {...rest} />
    </Wrap>
  );
});

export const Textarea = forwardRef<HTMLTextAreaElement, Common & TextareaHTMLAttributes<HTMLTextAreaElement> & { id: string }>(function Textarea({ label, hint, error, optionalLabel, className, dir, id, ...rest }, ref) {
  return (
    <Wrap id={id} label={label} hint={hint} error={error} optionalLabel={optionalLabel} required={rest.required} className={className}>
      <textarea ref={ref} id={id} dir={dir} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined} className={cn("field resize-none", error && "border-bordeaux")} {...rest} />
    </Wrap>
  );
});

export const Select = forwardRef<HTMLSelectElement, Common & SelectHTMLAttributes<HTMLSelectElement> & { id: string; children: ReactNode }>(function Select({ label, hint, error, optionalLabel, className, dir, id, children, ...rest }, ref) {
  return (
    <Wrap id={id} label={label} hint={hint} error={error} optionalLabel={optionalLabel} required={rest.required} className={className}>
      <select ref={ref} id={id} dir={dir} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined} className={cn("field", error && "border-bordeaux")} {...rest}>{children}</select>
    </Wrap>
  );
});

export function Checkbox({ id, label, className, ...rest }: InputHTMLAttributes<HTMLInputElement> & { id: string; label: ReactNode; className?: string }) {
  return (
    <label htmlFor={id} className={cn("flex cursor-pointer items-start gap-2 text-sm text-ink/80", className)}>
      <input id={id} type="checkbox" className="mt-0.5 accent-green" {...rest} />
      <span>{label}</span>
    </label>
  );
}

/** Selectable card used for delivery and payment methods. */
export function ChoiceCard({ selected, onSelect, name, value, title, description, trailing, disabled }: { selected: boolean; onSelect: () => void; name: string; value: string; title: ReactNode; description?: ReactNode; trailing?: ReactNode; disabled?: boolean }) {
  return (
    <label className={cn("flex cursor-pointer items-start justify-between gap-4 border p-4 transition-colors", selected ? "border-green bg-white/60" : "border-line hover:border-green/50", disabled && "cursor-not-allowed opacity-50")}>
      <span className="flex items-start gap-3">
        <input type="radio" name={name} value={value} checked={selected} onChange={onSelect} disabled={disabled} className="mt-1 accent-green" />
        <span><span className="block text-sm text-green">{title}</span>{description && <span className="block text-xs text-stone">{description}</span>}</span>
      </span>
      {trailing && <span className="font-latin text-sm text-green">{trailing}</span>}
    </label>
  );
}
