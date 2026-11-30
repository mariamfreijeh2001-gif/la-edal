"use server";
import { z } from "zod";
import { getProvider } from "@/services/data/provider";
import { toPublicOrder, type PublicOrder } from "@/features/orders/public";
import { rateLimit } from "@/lib/rate-limit";
import { logger } from "@/lib/logger";

export type TrackingState = { status: "idle" | "notfound" | "found"; order?: PublicOrder };

export async function trackOrder(_prev: TrackingState, formData: FormData): Promise<TrackingState> {
  const parsed = z.object({ number: z.string().trim().min(4).max(20), email: z.string().trim().email() }).safeParse({ number: formData.get("number"), email: formData.get("email") });
  if (!parsed.success) return { status: "notfound" };
  if (!(await rateLimit("track", 20))) return { status: "notfound" };
  try {
    const order = await (await getProvider()).getOrderByNumber(parsed.data.number, parsed.data.email);
    return order ? { status: "found", order: toPublicOrder(order) } : { status: "notfound" };
  } catch (err) {
    logger.error("order.track_failed", { error: String(err) });
    return { status: "notfound" };
  }
}
