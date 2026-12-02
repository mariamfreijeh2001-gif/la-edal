import "server-only";
import type { ContactEnquiry, Locale, Order, OrderStatus, SiteSettings } from "@/types/index";
import { getProvider } from "@/services/data/provider";
import { SITE_URL } from "@/config/site";
import { logger } from "@/lib/logger";
import { sendEmail, type SendResult } from "@/services/email/resend";
import { enquiryAck, enquiryHouse, newsletterWelcome, orderPlacedCustomer, orderPlacedHouse, orderStatusCustomer, type Rendered } from "@/services/email/templates";

/**
 * The notifications the shop sends, and when:
 *   order placed      → the customer (confirmation) and the house (new order)
 *   status changed    → the customer, for confirmed, processing, shipped (with tracking), delivered, cancelled, refunded
 *   enquiry received  → the house, and an acknowledgement to the customer
 *   newsletter joined → a welcome
 * Every attempt is written to the notification log, sent or not, so the admin
 * can see what went out. Recipients and the sender come from Settings.
 */
const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());

function sender(settings: SiteSettings) {
  const email = settings.notifications.fromEmail.trim();
  if (!isEmail(email)) return "";
  const name = settings.notifications.fromName.trim() || "LA EDEL";
  return `${name.replace(/[<>"]/g, "")} <${email}>`;
}

async function deliver(kind: string, to: string[], rendered: Rendered, settings: SiteSettings, orderId?: string | null) {
  const provider = await getProvider();
  const recipients = to.map((s) => s.trim().toLowerCase()).filter(isEmail);
  let result: SendResult;
  if (!recipients.length) result = { status: "skipped", reason: "No recipient configured" };
  else result = await sendEmail({ to: recipients, subject: rendered.subject, html: rendered.html, text: rendered.text, from: sender(settings), replyTo: settings.notifications.replyTo.trim() || settings.business.email.trim() || undefined });
  await provider.logNotification({
    kind, to: recipients.join(", ") || to.join(", "), subject: rendered.subject, status: result.status,
    providerId: result.status === "sent" ? result.id : null,
    error: result.status === "failed" ? result.error : result.status === "skipped" ? result.reason : null,
    orderId: orderId ?? null,
  });
  if (result.status !== "sent") logger.info("email.not_sent", { kind, status: result.status });
  return result;
}

export async function notifyOrderPlaced(order: Order) {
  try {
    const settings = await (await getProvider()).getSettings();
    const tasks: Promise<unknown>[] = [];
    if (settings.notifications.customerEmails) tasks.push(deliver("order.placed.customer", [order.email], orderPlacedCustomer(order, SITE_URL), settings, order.id));
    tasks.push(deliver("order.placed.house", settings.notifications.orderRecipients, orderPlacedHouse(order, SITE_URL), settings, order.id));
    await Promise.all(tasks);
  } catch (err) {
    logger.error("notify.order_placed", err);
  }
}

export async function notifyOrderStatus(order: Order, status: OrderStatus) {
  try {
    const settings = await (await getProvider()).getSettings();
    if (!settings.notifications.customerEmails) return;
    const rendered = orderStatusCustomer(order, status, SITE_URL);
    if (!rendered) return;
    await deliver(`order.${status}.customer`, [order.email], rendered, settings, order.id);
  } catch (err) {
    logger.error("notify.order_status", err);
  }
}

export async function notifyEnquiry(enquiry: ContactEnquiry) {
  try {
    const settings = await (await getProvider()).getSettings();
    const tasks: Promise<unknown>[] = [deliver("enquiry.house", settings.notifications.enquiryRecipients, enquiryHouse(enquiry, SITE_URL), settings)];
    if (settings.notifications.customerEmails) tasks.push(deliver("enquiry.ack", [enquiry.email], enquiryAck(enquiry, SITE_URL), settings));
    await Promise.all(tasks);
  } catch (err) {
    logger.error("notify.enquiry", err);
  }
}

export async function notifyNewsletterWelcome(email: string, locale: Locale) {
  try {
    const settings = await (await getProvider()).getSettings();
    if (!settings.notifications.customerEmails) return;
    await deliver("newsletter.welcome", [email], newsletterWelcome(locale, SITE_URL), settings);
  } catch (err) {
    logger.error("notify.newsletter", err);
  }
}
