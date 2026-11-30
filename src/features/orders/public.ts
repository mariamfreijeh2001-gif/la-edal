import type { Order } from "@/types/index";

/** What a customer may see when tracking or confirming: no internal notes, payment references or customer ids. */
export type PublicOrder = Omit<Order, "timeline" | "paymentReference" | "customerId" | "notes"> & {
  timeline: Array<{ at: string; status: Order["timeline"][number]["status"] }>;
};

export function toPublicOrder(o: Order): PublicOrder {
  const { timeline, paymentReference: _ref, customerId: _cid, notes: _notes, ...rest } = o;
  void _ref; void _cid; void _notes;
  return { ...rest, timeline: timeline.filter((t) => t.status !== "note").map((t) => ({ at: t.at, status: t.status })) };
}
