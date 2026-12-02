"use client";
import { useActionState, useState } from "react";
import { updateOrderStatus, type ActionState } from "@/features/admin/actions";
import { Input } from "@/features/admin/components/primitives";
import { nextStatuses } from "@/services/data/order-utils";
import type { Order, OrderStatus } from "@/types/index";

const STATUS_LABEL: Record<OrderStatus, string> = { pending: "Received", confirmed: "Confirmed", processing: "Being prepared", shipped: "Dispatched", delivered: "Delivered", cancelled: "Cancelled", refunded: "Refunded" };
const PAYMENT = ["unpaid", "test", "authorised", "paid", "refunded", "failed"] as const;

/**
 * One form for everything an administrator does to an order: the next step in
 * the pipeline (only the allowed ones are offered), the fields that step needs
 * (courier and tracking before dispatch, a reason before cancelling, the
 * reference for a refund), the payment status and an internal note.
 */
export function OrderStatusForm({ order }: { order: Order }) {
  const [state, action, pending] = useActionState<ActionState, FormData>(updateOrderStatus, { status: "idle" });
  const [status, setStatus] = useState<"" | OrderStatus>("");
  const options = nextStatuses(order.status);
  const showDispatch = status === "shipped" || (status === "" && (order.status === "confirmed" || order.status === "processing" || order.status === "shipped"));
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="id" value={order.id} />
      {state.status !== "idle" && state.message && <p role={state.status === "error" ? "alert" : "status"} className={`border px-4 py-3 text-sm ${state.status === "success" ? "border-green/30 bg-green/5 text-green" : "border-bordeaux/40 bg-bordeaux/5 text-bordeaux"}`}>{state.message}</p>}
      <div>
        <label className="field-label" htmlFor="status">Move the order to</label>
        <select id="status" name="status" value={status} onChange={(e) => setStatus(e.target.value as "" | OrderStatus)} className="field">
          <option value="">Keep as {STATUS_LABEL[order.status]}</option>
          {options.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
        </select>
        {options.length === 0 && <p className="mt-1 text-xs text-stone">This order has reached the end of the pipeline.</p>}
      </div>
      {showDispatch && (
        <fieldset className="border border-line p-4">
          <legend className="px-2 text-xs uppercase tracking-[0.16em] text-stone">Dispatch</legend>
          <div className="grid gap-3">
            <Input label="Courier" name="courier" defaultValue={order.fulfilment.courier ?? ""} hint="e.g. Qatar Post, Aramex, our driver" />
            <Input label="Tracking number" name="trackingNumber" defaultValue={order.fulfilment.trackingNumber ?? ""} />
            <Input label="Tracking link (https://…)" name="trackingUrl" defaultValue={order.fulfilment.trackingUrl ?? ""} />
          </div>
        </fieldset>
      )}
      {status === "cancelled" && <Input label="Reason for cancellation" name="cancelReason" required hint="Stock goes back on the shelf; the customer is told by email." />}
      {status === "refunded" && (
        <fieldset className="border border-line p-4">
          <legend className="px-2 text-xs uppercase tracking-[0.16em] text-stone">Refund</legend>
          <div className="grid gap-3">
            <Input label="Amount refunded (QAR)" name="refundAmount" type="number" step="0.01" defaultValue={order.refund?.amount ?? order.total} />
            <Input label="Refund reference" name="refundReference" defaultValue={order.refund?.reference ?? ""} hint="The bank or gateway reference" />
          </div>
        </fieldset>
      )}
      <div>
        <label className="field-label" htmlFor="paymentStatus">Payment status</label>
        <select id="paymentStatus" name="paymentStatus" defaultValue="" className="field">
          <option value="">Keep ({order.paymentStatus})</option>
          {PAYMENT.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        {order.paymentMethod === "cod" && <p className="mt-1 text-xs text-stone">Cash on delivery is marked paid when the order is delivered.</p>}
      </div>
      <div><label className="field-label" htmlFor="note">Internal note</label><textarea id="note" name="note" rows={3} className="field" placeholder="Seen only by the team" /></div>
      <button type="submit" disabled={pending} className="btn-primary w-full">{pending ? "Saving…" : status ? `Mark as ${STATUS_LABEL[status]}` : "Save"}</button>
      {status && status !== "cancelled" && status !== "refunded" && <p className="text-xs text-stone">The customer receives an email for this step.</p>}
    </form>
  );
}
