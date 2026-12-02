"use client";
import { useActionState } from "react";
import { adjustStock, type ActionState } from "@/features/admin/actions";

const REASONS: Array<[string, string]> = [["received", "Received from the atelier"], ["adjustment", "Stock count"], ["returned", "Returned by a customer"], ["damaged", "Damaged or lost"], ["correction", "Correction"]];

/** One line per size: a signed quantity, a reason, an optional note. */
export function StockAdjustForm({ variantId }: { variantId: string }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(adjustStock, { status: "idle" });
  return (
    <form action={action} className="flex flex-wrap items-center gap-2" key={state.status === "success" ? state.message : "form"}>
      <input type="hidden" name="variantId" value={variantId} />
      <input name="delta" type="number" step="1" placeholder="+2 / −1" aria-label="Quantity" className="field w-24 py-1.5 font-latin text-sm" required />
      <select name="reason" aria-label="Reason" className="field w-44 py-1.5 text-sm" defaultValue="received">{REASONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
      <input name="note" placeholder="Note" aria-label="Note" className="field w-40 py-1.5 text-sm" />
      <button type="submit" disabled={pending} className="btn-outline px-3 py-1.5 text-xs">{pending ? "…" : "Apply"}</button>
      {state.status !== "idle" && state.message && <span className={`text-xs ${state.status === "success" ? "text-green" : "text-bordeaux"}`}>{state.message}</span>}
    </form>
  );
}
