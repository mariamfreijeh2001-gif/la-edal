import { z } from "zod";
import { ALL_SIZES } from "@/types/index";

/** Qatar mobile numbers: 8 digits starting 3, 5, 6 or 7, optional +974. */
export const qatarPhone = z
  .string()
  .trim()
  // Arabic-Indic and Persian digits are accepted (Arabic keyboards type ٥٥٥٥١٢٣٤).
  .transform((v) => v.replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660)).replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06F0)))
  .transform((v) => v.replace(/[\s()-]/g, "").replace(/^(\+?974)/, ""))
  .refine((v) => /^[3567]\d{7}$/.test(v), { message: "invalidPhone" });

export const cartLineSchema = z.object({
  productId: z.string().min(1),
  variantId: z.string().min(1),
  slug: z.string().min(1),
  colorSlug: z.string().min(1).max(60),
  size: z.enum(ALL_SIZES),
  quantity: z.number().int().min(1).max(10),
});

export const checkoutSchema = z.object({
  email: z.string().trim().email({ message: "invalidEmail" }).max(254),
  phone: qatarPhone,
  fullName: z.string().trim().min(2, "requiredField").max(120),
  area: z.string().trim().min(2, "requiredField").max(120),
  zone: z.string().trim().max(10).optional().or(z.literal("")),
  street: z.string().trim().min(1, "requiredField").max(160),
  building: z.string().trim().min(1, "requiredField").max(120),
  apartment: z.string().trim().max(120).optional().or(z.literal("")),
  notes: z.string().trim().max(500).optional().or(z.literal("")),
  giftNote: z.string().trim().max(200).optional().or(z.literal("")),
  shippingMethodId: z.string().min(1, "requiredField"),
  paymentMethod: z.enum(["cod", "card", "wallet"]),
  locale: z.enum(["en", "ar"]),
  discountCode: z.string().trim().max(32).regex(/^[A-Za-z0-9-]*$/).optional().or(z.literal("")),
  lines: z.array(cartLineSchema).min(1).max(50),
});
export type CheckoutInput = z.infer<typeof checkoutSchema>;

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "requiredField").max(120),
  email: z.string().trim().email({ message: "invalidEmail" }).max(254),
  phone: z.string().trim().min(6, "requiredField").max(30),
  subject: z.string().trim().min(1, "requiredField").max(120),
  orderNumber: z.string().trim().max(20).optional().or(z.literal("")),
  message: z.string().trim().min(10, "shortMessage").max(3000),
  locale: z.enum(["en", "ar"]),
  website: z.string().max(200).optional(), // honeypot: any value means a bot filled the hidden field
});
