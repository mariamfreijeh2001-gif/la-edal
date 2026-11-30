"use server";
import { getProvider } from "@/services/data/provider";
import { contactSchema } from "@/features/checkout/schema";

export type ContactState = { status: "idle" | "success" | "error"; fieldErrors?: Record<string, string> };

export async function sendEnquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const parsed = contactSchema.safeParse({
    fullName: formData.get("fullName"), email: formData.get("email"), phone: formData.get("phone"), subject: formData.get("subject"),
    orderNumber: formData.get("orderNumber"), message: formData.get("message"), locale: formData.get("locale"), website: formData.get("website") ?? "",
  });
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) { const k = String(issue.path[0]); if (!fieldErrors[k]) fieldErrors[k] = issue.message; }
    return { status: "error", fieldErrors };
  }
  if (parsed.data.website) return { status: "success" }; // bot — pretend success
  const { website: _w, ...rest } = parsed.data;
  void _w;
  await (await getProvider()).createEnquiry({ ...rest, orderNumber: rest.orderNumber || undefined });
  return { status: "success" };
}
