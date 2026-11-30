"use client";
import { useActionState } from "react";
import { trackOrder, type TrackingState } from "@/features/orders/actions";
import { useI18n } from "@/components/providers/I18nProvider";
import { OrderSummary } from "@/features/orders/components/OrderSummary";

export function TrackingForm() {
  const { locale, dict } = useI18n();
  const [state, action, pending] = useActionState<TrackingState, FormData>(trackOrder, { status: "idle" });
  return (
    <div>
      <form action={action} className="mx-auto grid max-w-2xl gap-5 border border-line bg-white/50 p-7 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <div>
          <label htmlFor="tr-number" className="field-label">{dict.tracking.orderNumber}</label>
          <input id="tr-number" name="number" required placeholder="LE-XXXXXX" className="field font-latin uppercase" />
        </div>
        <div>
          <label htmlFor="tr-email" className="field-label">{dict.tracking.email}</label>
          <input id="tr-email" name="email" type="email" required className="field" />
        </div>
        <button type="submit" disabled={pending} className="btn-primary whitespace-nowrap">{pending ? dict.common.loading : dict.tracking.find}</button>
      </form>
      {state.status === "notfound" && <p role="alert" className="mt-5 text-center text-sm text-bordeaux">{dict.tracking.notFound}</p>}
      {state.status === "found" && state.order && (
        <div className="mt-14">
          <div className="mb-8 flex items-baseline justify-between border-b border-line pb-4">
            <h2 className="font-display text-2xl text-green">{dict.tracking.orderNumber} <span className="font-latin">{state.order.number}</span></h2>
          </div>
          <OrderSummary order={state.order} locale={locale} />
        </div>
      )}
    </div>
  );
}
