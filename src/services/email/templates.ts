import type { ContactEnquiry, Locale, Order, OrderStatus } from "@/types/index";
import { BRAND } from "@/constants/index";
import { ADMIN_HOST } from "@/config/site";
import { adminUrl } from "@/lib/admin-host";

/**
 * Bilingual HTML emails in the house style: ivory paper, Edel Green type, a
 * gold rule, plain tables that every mail client renders. Text alternatives
 * are built from the same strings. Nothing here reads the database.
 */
const t = {
  en: {
    greeting: (name: string) => `Dear ${name},`,
    placedSubject: (n: string) => `Your LA EDEL order ${n}`,
    placedTitle: "Thank you for your order.",
    placedBody: (n: string) => `We have received order ${n}. We will confirm it shortly and let you know when it is on its way.`,
    confirmedSubject: (n: string) => `Order ${n} confirmed`,
    confirmedTitle: "Your order is confirmed.",
    confirmedBody: "Your dress is being prepared. We will write again when it leaves us.",
    processingSubject: (n: string) => `Order ${n} is being prepared`,
    processingTitle: "Your order is being prepared.",
    processingBody: "Your dress is being pressed, wrapped in Bordeaux tissue and placed in its green box.",
    shippedSubject: (n: string) => `Order ${n} is on its way`,
    shippedTitle: "Your order is on its way.",
    shippedBody: "Your green box has left us and is on its way to you.",
    deliveredSubject: (n: string) => `Order ${n} delivered`,
    deliveredTitle: "Your order has arrived.",
    deliveredBody: "We hope the dress is everything you wished for. If anything needs attention, reply to this email.",
    cancelledSubject: (n: string) => `Order ${n} cancelled`,
    cancelledTitle: "Your order has been cancelled.",
    cancelledBody: "If you did not ask for this, or would like to order again, reply to this email and we will help.",
    refundedSubject: (n: string) => `Order ${n} refunded`,
    refundedTitle: "Your refund has been issued.",
    refundedBody: "The amount will appear on your statement within a few working days, depending on your bank.",
    courier: "Courier", tracking: "Tracking number", trackLink: "Track your parcel", refundReference: "Refund reference", amount: "Amount",
    orderSummary: "Order summary", item: "Item", qty: "Qty", price: "Price", subtotal: "Subtotal", delivery: "Delivery", discount: "Discount", total: "Total",
    deliveringTo: "Delivering to", payment: "Payment", cod: "Cash on delivery", card: "Card", wallet: "Digital wallet", testNote: "This is a test order placed during the demonstration period; no payment was taken.",
    questions: "Questions? Reply to this email or write to us on WhatsApp.", signoff: "LA EDEL, Doha",
    houseNewOrder: (n: string) => `New order ${n}`, houseNewOrderTitle: "A new order has been placed.", openAdmin: "Open in the administration",
    houseEnquiry: (s: string) => `New enquiry: ${s}`, houseEnquiryTitle: "A customer has written.", from: "From", phone: "Phone", orderRef: "Order", message: "Message",
    enquiryAckSubject: "We have received your message", enquiryAckTitle: "Thank you for writing.", enquiryAckBody: "We have your message and will reply within one working day.",
    welcomeSubject: "Welcome to LA EDEL", welcomeTitle: "Welcome.", welcomeBody: "You will be the first to hear of new arrivals, and of the few dresses we make each season.",
  },
  ar: {
    greeting: (name: string) => `عزيزتي ${name}،`,
    placedSubject: (n: string) => `طلبك من لا إيدل ${n}`,
    placedTitle: "شكرًا لطلبك.",
    placedBody: (n: string) => `وصلنا الطلب ${n}. سنؤكّده قريبًا ونخبرك حين يكون في طريقه إليك.`,
    confirmedSubject: (n: string) => `تأكيد الطلب ${n}`,
    confirmedTitle: "تمّ تأكيد طلبك.",
    confirmedBody: "فستانك قيد التجهيز. سنكتب لك مجدّدًا حين يغادرنا.",
    processingSubject: (n: string) => `الطلب ${n} قيد التجهيز`,
    processingTitle: "طلبك قيد التجهيز.",
    processingBody: "فستانك يُكوى ويُلفّ بورق الحرير البوردو ويوضع في علبته الخضراء.",
    shippedSubject: (n: string) => `الطلب ${n} في طريقه إليك`,
    shippedTitle: "طلبك في طريقه إليك.",
    shippedBody: "غادرتنا علبتك الخضراء وهي في طريقها إليك.",
    deliveredSubject: (n: string) => `تمّ توصيل الطلب ${n}`,
    deliveredTitle: "وصل طلبك.",
    deliveredBody: "نرجو أن يكون الفستان كما تمنّيتِ. إن احتاج شيء إلى عناية، ردّي على هذه الرسالة.",
    cancelledSubject: (n: string) => `إلغاء الطلب ${n}`,
    cancelledTitle: "تمّ إلغاء طلبك.",
    cancelledBody: "إن لم تطلبي ذلك، أو أردتِ الطلب مجدّدًا، ردّي على هذه الرسالة وسنساعدك.",
    refundedSubject: (n: string) => `استرداد الطلب ${n}`,
    refundedTitle: "تمّ إصدار المبلغ المسترَدّ.",
    refundedBody: "سيظهر المبلغ في كشف حسابك خلال أيام عمل قليلة بحسب مصرفك.",
    courier: "شركة الشحن", tracking: "رقم التتبّع", trackLink: "تتبّعي طردك", refundReference: "مرجع الاسترداد", amount: "المبلغ",
    orderSummary: "ملخّص الطلب", item: "القطعة", qty: "الكمية", price: "السعر", subtotal: "المجموع الفرعي", delivery: "التوصيل", discount: "الخصم", total: "الإجمالي",
    deliveringTo: "التوصيل إلى", payment: "الدفع", cod: "الدفع عند الاستلام", card: "بطاقة", wallet: "محفظة رقمية", testNote: "هذا طلب تجريبي خلال فترة العرض؛ لم يُؤخذ أيّ مبلغ.",
    questions: "لديكِ سؤال؟ ردّي على هذه الرسالة أو راسلينا عبر واتساب.", signoff: "لا إيدل، الدوحة",
    houseNewOrder: (n: string) => `طلب جديد ${n}`, houseNewOrderTitle: "تمّ وضع طلب جديد.", openAdmin: "افتحيه في لوحة الإدارة",
    houseEnquiry: (s: string) => `استفسار جديد: ${s}`, houseEnquiryTitle: "كتبت إلينا عميلة.", from: "من", phone: "الهاتف", orderRef: "الطلب", message: "الرسالة",
    enquiryAckSubject: "وصلتنا رسالتك", enquiryAckTitle: "شكرًا لرسالتك.", enquiryAckBody: "وصلتنا رسالتك وسنردّ خلال يوم عمل واحد.",
    welcomeSubject: "أهلًا بكِ في لا إيدل", welcomeTitle: "أهلًا بكِ.", welcomeBody: "ستكونين أوّل من يعلم بالوصول الجديد، وبالفساتين القليلة التي نصنعها كلّ موسم.",
  },
} as const;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
const money = (n: number, locale: Locale) => `${locale === "ar" ? "ر.ق" : "QAR"} ${n.toLocaleString("en-QA", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

function layout(locale: Locale, title: string, bodyHtml: string, siteUrl: string) {
  const dir = locale === "ar" ? "rtl" : "ltr";
  const font = locale === "ar" ? "'Noto Naskh Arabic', 'Segoe UI', Tahoma, sans-serif" : "Georgia, 'Times New Roman', serif";
  return `<!doctype html><html lang="${locale}" dir="${dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:#F6F2EA;font-family:${font};color:#1F3F34;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#F6F2EA;"><tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#FBF8F3;border:1px solid #E6DFD2;">
<tr><td style="padding:28px 32px 12px;text-align:center;"><a href="${siteUrl}" style="text-decoration:none;color:${BRAND.green};font-size:20px;letter-spacing:0.28em;">LA EDEL</a><div style="height:1px;background:${BRAND.gold};margin:18px auto 0;width:48px;"></div></td></tr>
<tr><td style="padding:12px 32px 8px;"><h1 style="margin:0;font-weight:normal;font-size:24px;line-height:1.3;color:${BRAND.green};">${esc(title)}</h1></td></tr>
<tr><td style="padding:0 32px 28px;font-size:15px;line-height:1.7;color:#2b2b2b;">${bodyHtml}</td></tr>
<tr><td style="padding:18px 32px 28px;border-top:1px solid #E6DFD2;font-size:12px;line-height:1.6;color:#7a7368;text-align:center;">${esc(t[locale].signoff)} · <a href="${siteUrl}" style="color:#7a7368;">${esc(siteUrl.replace(/^https?:\/\//, ""))}</a></td></tr>
</table></td></tr></table></body></html>`;
}

function orderTable(o: Order, locale: Locale) {
  const s = t[locale];
  const rows = o.items.map((i) => `<tr><td style="padding:8px 0;border-bottom:1px solid #E6DFD2;">${esc(i.name[locale])}<br><span style="color:#7a7368;font-size:12px;">${esc(i.colorName[locale])} · ${esc(i.size)} · ${esc(i.sku)}</span></td><td style="padding:8px 0;border-bottom:1px solid #E6DFD2;text-align:center;">${i.quantity}</td><td style="padding:8px 0;border-bottom:1px solid #E6DFD2;text-align:end;white-space:nowrap;">${money(i.lineTotal, locale)}</td></tr>`).join("");
  const line = (label: string, value: string, strong = false) => `<tr><td colspan="2" style="padding:6px 0;${strong ? "font-size:17px;color:#1F3F34;" : "color:#7a7368;"}">${esc(label)}</td><td style="padding:6px 0;text-align:end;white-space:nowrap;${strong ? "font-size:17px;color:#1F3F34;" : ""}">${value}</td></tr>`;
  const a = o.shippingAddress;
  return `<h2 style="font-weight:normal;font-size:13px;letter-spacing:0.16em;text-transform:uppercase;color:#7a7368;margin:24px 0 8px;">${esc(s.orderSummary)} · ${esc(o.number)}</h2>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:14px;">
<tr><th align="${locale === "ar" ? "right" : "left"}" style="font-weight:normal;color:#7a7368;font-size:12px;padding-bottom:6px;">${esc(s.item)}</th><th style="font-weight:normal;color:#7a7368;font-size:12px;">${esc(s.qty)}</th><th align="${locale === "ar" ? "left" : "right"}" style="font-weight:normal;color:#7a7368;font-size:12px;">${esc(s.price)}</th></tr>
${rows}
${line(s.subtotal, money(o.subtotal, locale))}
${line(s.delivery, money(o.shippingFee, locale))}
${o.discountAmount ? line(`${s.discount} (${esc(o.discount?.code ?? "")})`, `− ${money(o.discountAmount, locale)}`) : ""}
${line(s.total, money(o.total, locale), true)}
</table>
<p style="margin:20px 0 0;font-size:13px;color:#7a7368;">${esc(s.deliveringTo)}</p>
<p style="margin:4px 0 0;font-size:14px;">${esc(a.fullName)}<br>${esc(a.building)}, ${esc(a.street)}<br>${esc(a.area)}${a.zone ? ` · ${esc(a.zone)}` : ""}<br>${esc(a.phone)}</p>
<p style="margin:12px 0 0;font-size:13px;color:#7a7368;">${esc(s.payment)}: ${esc(s[o.paymentMethod])}</p>
${o.isTest ? `<p style="margin:12px 0 0;font-size:12px;color:#8a6d1f;">${esc(s.testNote)}</p>` : ""}`;
}

export interface Rendered { subject: string; html: string; text: string }

export function orderPlacedCustomer(o: Order, siteUrl: string): Rendered {
  const s = t[o.locale];
  const title = s.placedTitle;
  const body = `<p>${esc(s.greeting(o.shippingAddress.fullName))}</p><p>${esc(s.placedBody(o.number))}</p>${orderTable(o, o.locale)}<p style="margin-top:24px;color:#7a7368;font-size:13px;">${esc(s.questions)}</p>`;
  return { subject: s.placedSubject(o.number), html: layout(o.locale, title, body, siteUrl), text: `${title}\n\n${s.placedBody(o.number)}\n\n${textSummary(o)}` };
}

export function orderStatusCustomer(o: Order, status: OrderStatus, siteUrl: string): Rendered | null {
  const s = t[o.locale];
  const map: Partial<Record<OrderStatus, { subject: string; title: string; body: string }>> = {
    confirmed: { subject: s.confirmedSubject(o.number), title: s.confirmedTitle, body: s.confirmedBody },
    processing: { subject: s.processingSubject(o.number), title: s.processingTitle, body: s.processingBody },
    shipped: { subject: s.shippedSubject(o.number), title: s.shippedTitle, body: s.shippedBody },
    delivered: { subject: s.deliveredSubject(o.number), title: s.deliveredTitle, body: s.deliveredBody },
    cancelled: { subject: s.cancelledSubject(o.number), title: s.cancelledTitle, body: s.cancelledBody },
    refunded: { subject: s.refundedSubject(o.number), title: s.refundedTitle, body: s.refundedBody },
  };
  const m = map[status];
  if (!m) return null;
  let extra = "";
  if (status === "shipped" && (o.fulfilment.courier || o.fulfilment.trackingNumber)) {
    extra = `<table role="presentation" cellspacing="0" cellpadding="0" style="margin:16px 0;font-size:14px;">${o.fulfilment.courier ? `<tr><td style="color:#7a7368;padding:2px 16px 2px 0;">${esc(s.courier)}</td><td>${esc(o.fulfilment.courier)}</td></tr>` : ""}${o.fulfilment.trackingNumber ? `<tr><td style="color:#7a7368;padding:2px 16px 2px 0;">${esc(s.tracking)}</td><td>${esc(o.fulfilment.trackingNumber)}</td></tr>` : ""}</table>${o.fulfilment.trackingUrl ? `<p><a href="${esc(o.fulfilment.trackingUrl)}" style="color:${BRAND.green};">${esc(s.trackLink)} →</a></p>` : ""}`;
  }
  if (status === "refunded" && o.refund) {
    extra = `<table role="presentation" cellspacing="0" cellpadding="0" style="margin:16px 0;font-size:14px;">${o.refund.amount ? `<tr><td style="color:#7a7368;padding:2px 16px 2px 0;">${esc(s.amount)}</td><td>${money(o.refund.amount, o.locale)}</td></tr>` : ""}${o.refund.reference ? `<tr><td style="color:#7a7368;padding:2px 16px 2px 0;">${esc(s.refundReference)}</td><td>${esc(o.refund.reference)}</td></tr>` : ""}</table>`;
  }
  const body = `<p>${esc(s.greeting(o.shippingAddress.fullName))}</p><p>${esc(m.body)}</p>${extra}${status === "cancelled" || status === "refunded" ? "" : orderTable(o, o.locale)}<p style="margin-top:24px;color:#7a7368;font-size:13px;">${esc(s.questions)}</p>`;
  return { subject: m.subject, html: layout(o.locale, m.title, body, siteUrl), text: `${m.title}\n\n${m.body}\n\n${o.number}` };
}

export function orderPlacedHouse(o: Order, siteUrl: string): Rendered {
  const s = t.en;
  const body = `<p>${esc(s.houseNewOrderTitle)} ${o.isTest ? "<strong>(test order)</strong>" : ""}</p>${orderTable(o, "en")}<p style="margin-top:20px;"><a href="${adminUrl(`/orders/${o.id}`, siteUrl, ADMIN_HOST)}" style="color:${BRAND.green};">${esc(s.openAdmin)} →</a></p>`;
  return { subject: `${s.houseNewOrder(o.number)} · ${money(o.total, "en")}${o.isTest ? " (test)" : ""}`, html: layout("en", s.houseNewOrder(o.number), body, siteUrl), text: `${s.houseNewOrderTitle}\n\n${textSummary(o)}\n\n${adminUrl(`/orders/${o.id}`, siteUrl, ADMIN_HOST)}` };
}

export function enquiryHouse(e: ContactEnquiry, siteUrl: string): Rendered {
  const s = t.en;
  const body = `<p>${esc(s.houseEnquiryTitle)}</p><table role="presentation" cellspacing="0" cellpadding="0" style="font-size:14px;">
<tr><td style="color:#7a7368;padding:2px 16px 2px 0;">${esc(s.from)}</td><td>${esc(e.fullName)} · <a href="mailto:${esc(e.email)}">${esc(e.email)}</a></td></tr>
<tr><td style="color:#7a7368;padding:2px 16px 2px 0;">${esc(s.phone)}</td><td>${esc(e.phone)}</td></tr>
${e.orderNumber ? `<tr><td style="color:#7a7368;padding:2px 16px 2px 0;">${esc(s.orderRef)}</td><td>${esc(e.orderNumber)}</td></tr>` : ""}
</table><p style="margin-top:16px;color:#7a7368;font-size:13px;">${esc(s.message)}</p><p style="white-space:pre-wrap;">${esc(e.message)}</p><p><a href="${adminUrl("/enquiries", siteUrl, ADMIN_HOST)}" style="color:${BRAND.green};">${esc(s.openAdmin)} →</a></p>`;
  return { subject: s.houseEnquiry(e.subject), html: layout("en", s.houseEnquiry(e.subject), body, siteUrl), text: `${e.fullName} <${e.email}> ${e.phone}\n\n${e.message}` };
}

export function enquiryAck(e: ContactEnquiry, siteUrl: string): Rendered {
  const s = t[e.locale];
  const body = `<p>${esc(s.greeting(e.fullName))}</p><p>${esc(s.enquiryAckBody)}</p><p style="margin-top:24px;color:#7a7368;font-size:13px;">${esc(s.questions)}</p>`;
  return { subject: s.enquiryAckSubject, html: layout(e.locale, s.enquiryAckTitle, body, siteUrl), text: `${s.enquiryAckTitle}\n\n${s.enquiryAckBody}` };
}

export function newsletterWelcome(locale: Locale, siteUrl: string): Rendered {
  const s = t[locale];
  const body = `<p>${esc(s.welcomeBody)}</p><p style="margin-top:20px;"><a href="${siteUrl}/${locale}/new-arrivals" style="color:${BRAND.green};">${esc(locale === "ar" ? "وصل حديثًا" : "New arrivals")} →</a></p>`;
  return { subject: s.welcomeSubject, html: layout(locale, s.welcomeTitle, body, siteUrl), text: `${s.welcomeTitle}\n\n${s.welcomeBody}` };
}

function textSummary(o: Order) {
  return [`${o.number}`, ...o.items.map((i) => `${i.name.en} ${i.colorName.en} ${i.size} x${i.quantity} ${i.lineTotal}`), `Subtotal ${o.subtotal}`, `Delivery ${o.shippingFee}`, o.discountAmount ? `Discount -${o.discountAmount}` : "", `Total ${o.total} QAR`, "", `${o.shippingAddress.fullName}, ${o.shippingAddress.building}, ${o.shippingAddress.street}, ${o.shippingAddress.area}, ${o.shippingAddress.phone}`].filter(Boolean).join("\n");
}
