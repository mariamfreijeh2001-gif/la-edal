"use server";
import { getProvider } from "@/services/data/provider";
import { rateLimit } from "@/lib/rate-limit";
import { logger } from "@/lib/logger";
import { contactSchema } from "@/features/checkout/schema";
import { after } from "next/server";
import { notifyEnquiry } from "@/services/email/notify";

export type ContactState = { status: "idle" | "success" | "error"; fieldErrors?: Record<string, string>; values?: Record<string, string> };

export async function sendEnquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const parsed = contactSchema.safeParse({
    fullName: formData.get("fullName"), email: formData.get("email"), phone: formData.get("phone"), subject: formData.get("subject"),
    orderNumber: formData.get("orderNumber"), message: formData.get("message"), locale: formData.get("locale"), website: formData.get("website") ?? "",
  });
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) { const k = String(issue.path[0]); if (!fieldErrors[k]) fieldErrors[k] = issue.message; }
    const values = Object.fromEntries(["fullName", "email", "phone", "subject", "orderNumber", "message"].map((k) => [k, String(formData.get(k) ?? "").slice(0, 3000)]));
    return { status: "error", fieldErrors, values };
  }
  if (parsed.data.website) return { status: "success" }; // bot — pretend success
  if (!(await rateLimit("contact", 5))) return { status: "success" }; // quietly drop floods
  const { website: _w, ...rest } = parsed.data;
  void _w;
  try {
    const enquiry = await (await getProvider()).createEnquiry({ ...rest, orderNumber: rest.orderNumber || undefined });
    after(() => notifyEnquiry(enquiry));
    return { status: "success" };
  } catch (err) {
    logger.error("contact.create_failed", { error: String(err) });
    return { status: "error", fieldErrors: { form: "server" } };
  }
}
