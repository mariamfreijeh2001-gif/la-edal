export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatPrice(amount: number, locale: "en" | "ar", currency = "QAR") {
  // Keep Latin digits for prices in both languages so figures read the same on
  // product cards, bag and invoices.
  const formatted = new Intl.NumberFormat("en-QA", {
    style: "currency",
    currency,
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
  // Intl gives "QAR 100" — present as "QAR 100" in EN and "100 ر.ق" in AR.
  if (locale === "ar") {
    return `${formatted.replace(/[^\d.,]/g, "").trim()} ر.ق`;
  }
  return formatted;
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function generateId(prefix = "") {
  const rand = Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => (b % 36).toString(36)).join("");
  return `${prefix}${Date.now().toString(36)}${rand}`;
}
