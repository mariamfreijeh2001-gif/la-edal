"use client";
import { useActionState } from "react";
import { adminLogin, type ActionState } from "@/features/admin/actions";

export function LoginForm({ next, withEmail }: { next: string; withEmail: boolean }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(adminLogin, { status: "idle" });
  return (
    <form action={action} className="mt-8 space-y-5">
      <input type="hidden" name="next" value={next} />
      {withEmail && <div><label htmlFor="email" className="field-label">Email</label><input id="email" name="email" type="email" required className="field" /></div>}
      <div><label htmlFor="password" className="field-label">Password</label><input id="password" name="password" type="password" required className="field" /></div>
      {state.status === "error" && <p role="alert" className="text-sm text-bordeaux">{state.message}</p>}
      <button type="submit" disabled={pending} className="btn-primary w-full">{pending ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
