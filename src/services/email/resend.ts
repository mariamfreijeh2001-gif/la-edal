import "server-only";
import { logger } from "@/lib/logger";

/**
 * A thin client for Resend's REST API (https://resend.com/docs/api-reference/emails/send-email).
 * No SDK: one POST with the API key from RESEND_API_KEY. Without a key nothing
 * is sent and the caller records the email as skipped.
 */
export interface EmailMessage {
  to: string[];
  subject: string;
  html: string;
  text?: string;
  from: string;
  replyTo?: string;
}

export type SendResult = { status: "sent"; id: string } | { status: "skipped"; reason: string } | { status: "failed"; error: string };

export function isEmailConfigured() {
  return Boolean(process.env.RESEND_API_KEY);
}

export async function sendEmail(message: EmailMessage): Promise<SendResult> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { status: "skipped", reason: "RESEND_API_KEY is not set" };
  if (!message.from) return { status: "skipped", reason: "No sender address: set the from address in Settings → Notifications" };
  if (!message.to.length) return { status: "skipped", reason: "No recipient" };
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: message.from, to: message.to, subject: message.subject, html: message.html, text: message.text, reply_to: message.replyTo || undefined }),
    });
    const body = (await res.json().catch(() => ({}))) as { id?: string; message?: string; name?: string };
    if (!res.ok) {
      logger.warn("email.failed", { status: res.status, message: body.message ?? body.name });
      return { status: "failed", error: `${res.status} ${body.message ?? body.name ?? "Resend error"}` };
    }
    return { status: "sent", id: body.id ?? "" };
  } catch (err) {
    logger.error("email.error", err);
    return { status: "failed", error: String(err) };
  }
}
