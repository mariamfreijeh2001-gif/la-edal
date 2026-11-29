"use client";
import { useFormStatus } from "react-dom";

export function SubmitButton({ children, variant = "primary" }: { children: React.ReactNode; variant?: "primary" | "outline" | "bordeaux" }) {
  const { pending } = useFormStatus();
  const cls = variant === "outline" ? "btn-outline" : variant === "bordeaux" ? "btn-bordeaux" : "btn-primary";
  return <button type="submit" disabled={pending} className={cls}>{pending ? "Saving…" : children}</button>;
}
