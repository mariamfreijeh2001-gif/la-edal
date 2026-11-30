"use server";
import { z } from "zod";
import { getProvider } from "@/services/data/provider";
import { isLocale } from "@/lib/i18n/config";

const schema = z.object({
  email: z.string().trim().email().max(254),
  consent: z.literal("on"),
  locale: z.string(),
});

export type NewsletterState = { status: "idle" | "success" | "error"; message?: string };

export async function subscribeNewsletter(_prev: NewsletterState, formData: FormData): Promise<NewsletterState> {
  const parsed = schema.safeParse({ email: formData.get("email"), consent: formData.get("consent"), locale: formData.get("locale") });
  if (!parsed.success) return { status: "error" };
  const locale = isLocale(parsed.data.locale) ? parsed.data.locale : "en";
  const provider = await getProvider();
  await provider.subscribeNewsletter(parsed.data.email, locale);
  return { status: "success" };
}
