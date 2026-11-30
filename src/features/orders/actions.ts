"use server";
import { z } from "zod";
import { getProvider } from "@/services/data/provider";
import type { Order } from "@/types/index";

export type TrackingState = { status: "idle" | "notfound" | "found"; order?: Order };

export async function trackOrder(_prev: TrackingState, formData: FormData): Promise<TrackingState> {
  const parsed = z.object({ number: z.string().trim().min(4).max(20), email: z.string().trim().email() }).safeParse({ number: formData.get("number"), email: formData.get("email") });
  if (!parsed.success) return { status: "notfound" };
  const order = await (await getProvider()).getOrderByNumber(parsed.data.number, parsed.data.email);
  return order ? { status: "found", order } : { status: "notfound" };
}
