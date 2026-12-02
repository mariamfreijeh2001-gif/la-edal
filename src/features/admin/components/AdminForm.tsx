"use client";
import { useActionState } from "react";
import type { ActionState } from "@/features/admin/actions";
import { cn } from "@/lib/utils";

/**
 * A form around a server action that returns an ActionState: shows the
 * message, disables the submit while pending. The fields are server-rendered
 * children, so every admin form stays a plain HTML form.
 */
export function AdminForm({ action, children, className, submitLabel = "Save", submitClassName, resetOnSuccess = false, confirm }: {
  action: (prev: ActionState, formData: FormData) => Promise<ActionState>;
  children: React.ReactNode; className?: string; submitLabel?: string; submitClassName?: string; resetOnSuccess?: boolean; confirm?: string;
}) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(action, { status: "idle" });
  return (
    <form
      action={formAction}
      className={className}
      key={resetOnSuccess && state.status === "success" ? Date.now() : undefined}
      onSubmit={confirm ? (e) => { if (!window.confirm(confirm)) e.preventDefault(); } : undefined}
    >
      {state.status !== "idle" && state.message && (
        <p role={state.status === "error" ? "alert" : "status"} className={cn("mb-4 border px-4 py-3 text-sm", state.status === "success" ? "border-green/30 bg-green/5 text-green" : "border-bordeaux/40 bg-bordeaux/5 text-bordeaux")}>{state.message}</p>
      )}
      {children}
      <button type="submit" disabled={pending} className={submitClassName ?? "btn-primary mt-5"}>{pending ? "Saving…" : submitLabel}</button>
    </form>
  );
}
