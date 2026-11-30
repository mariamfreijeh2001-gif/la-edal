"use server";
import { cookies } from "next/headers";
import { getProvider } from "@/services/data/provider";
import { rateLimit } from "@/lib/rate-limit";
import { logger } from "@/lib/logger";
import { checkoutSchema } from "@/features/checkout/schema";
import { LAST_ORDER_COOKIE } from "@/constants/index";

export type CheckoutState =
  | { status: "idle" }
  | { status: "error"; code?: "EMPTY" | "STOCK" | "PRODUCT" | "SHIPPING" | "PAYMENT" | "VALIDATION" | "RATE" | "SERVER"; fieldErrors?: Record<string, string>; values?: Record<string, string> }
  | { status: "success"; number: string };


const TEXT_FIELDS = ["email", "phone", "fullName", "area", "zone", "street", "building", "apartment", "notes", "giftNote"] as const;

export async function placeOrder(_prev: CheckoutState, formData: FormData): Promise<CheckoutState> {
  // React resets the form after an action; the typed values go back so one typo never empties the address.
  const values = Object.fromEntries(TEXT_FIELDS.map((k) => [k, String(formData.get(k) ?? "").slice(0, 500)]));
  let lines: unknown = [];
  try { lines = JSON.parse(String(formData.get("lines") ?? "[]")); } catch { lines = []; }
  const parsed = checkoutSchema.safeParse({
    email: formData.get("email"), phone: formData.get("phone"), fullName: formData.get("fullName"), area: formData.get("area"),
    zone: formData.get("zone"), street: formData.get("street"), building: formData.get("building"), apartment: formData.get("apartment"),
    notes: formData.get("notes"), giftNote: formData.get("giftNote"), shippingMethodId: formData.get("shippingMethodId"), paymentMethod: formData.get("paymentMethod"),
    locale: formData.get("locale"), lines,
  });
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message === "Required" ? "requiredField" : issue.message;
    }
    return { status: "error", code: fieldErrors.lines ? "EMPTY" : "VALIDATION", fieldErrors, values };
  }
  const d = parsed.data;
  if (!(await rateLimit("checkout", 10))) return { status: "error", code: "RATE" };
  const provider = await getProvider();
  let result: Awaited<ReturnType<typeof provider.createOrder>>;
  try {
    result = await provider.createOrder({
    lines: d.lines,
    email: d.email,
    locale: d.locale,
    shippingAddress: {
      fullName: d.fullName, phone: d.phone, area: d.area, zone: d.zone || undefined, street: d.street, building: d.building,
      apartment: d.apartment || undefined, notes: d.notes || undefined, country: "QA",
    },
    shippingMethodId: d.shippingMethodId,
    paymentMethod: d.paymentMethod,
    giftNote: d.giftNote || undefined,
    });
  } catch (err) {
    logger.error("checkout.create_order_failed", { error: String(err) });
    return { status: "error", code: "SERVER", values };
  }
  if (!result.ok) return { status: "error", code: result.code, values };
  const jar = await cookies();
  jar.set(LAST_ORDER_COOKIE, JSON.stringify({ number: result.order.number, email: result.order.email }), {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 24,
  });
  return { status: "success", number: result.order.number };
}
