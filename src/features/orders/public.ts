import type { Order } from "@/types/index";

/** What a customer may see when tracking or confirming: no internal notes, payment references, customer ids, refund references or who acted. */
export type PublicOrder = Omit<Order, "timeline" | "paymentReference" | "customerId" | "notes" | "refund" | "cancelReason"> & {
  timeline: Array<{ at: string; status: Order["timeline"][number]["status"] }>;
};

export function toPublicOrder(o: Order): PublicOrder {
  const { timeline, paymentReference: _ref, customerId: _cid, notes: _notes, refund: _refund, cancelReason: _reason, ...rest } = o;
  void _ref; void _cid; void _notes; void _refund; void _reason;
  return { ...rest, fulfilment: { courier: o.fulfilment?.courier, trackingNumber: o.fulfilment?.trackingNumber, trackingUrl: o.fulfilment?.trackingUrl, shippedAt: o.fulfilment?.shippedAt, deliveredAt: o.fulfilment?.deliveredAt }, timeline: timeline.filter((t) => t.status !== "note").map((t) => ({ at: t.at, status: t.status })) };
}
