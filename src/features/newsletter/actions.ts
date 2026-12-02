"use server";
import { z } from "zod";
import { getProvider } from "@/services/data/provider";
import { rateLimit } from "@/lib/rate-limit";
import { logger } from "@/lib/logger";
import { isLocale } from "@/lib/i18n/config";
import { after } from "next/server";
import { notifyNewsletterWelcome } from "@/services/email/notify";

const schema = z.object({
  email: z.string().trim().email().max(254),
  consent: z.literal("on"),
  locale: z.string(),
});

export type NewsletterState = { status: "idle" | "success" | "error"; message?: string; email?: string };

export async function subscribeNewsletter(_prev: NewsletterState, formData: FormData): Promise<NewsletterState> {
  const parsed = schema.safeParse({ email: formData.get("email"), consent: formData.get("consent"), locale: formData.get("locale") });
  if (!parsed.success) return { status: "error", email: String(formData.get("email") ?? "").slice(0, 254) };
  const locale = isLocale(parsed.data.locale) ? parsed.data.locale : "en";
  if (!(await rateLimit("newsletter", 5))) return { status: "success" };
  try {
    const result = await (await getProvider()).subscribeNewsletter(parsed.data.email, locale);
    if (!result.already) { const email = parsed.data.email; after(() => notifyNewsletterWelcome(email, locale)); }
    return { status: "success" };
  } catch (err) {
    logger.error("newsletter.subscribe_failed", { error: String(err) });
    return { status: "error" };
  }
}
