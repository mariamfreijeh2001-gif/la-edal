import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { LAST_ORDER_COOKIE } from "@/constants/index";
import { OrderSummary } from "@/features/orders/components/OrderSummary";
import { Monogram } from "@/components/brand/Logo";
import { Reveal } from "@/components/motion/Reveal";
import { getProvider } from "@/services/data/provider";
import { getDictionary, href, isLocale, fmt } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string; number: string }> };
export const metadata: Metadata = { robots: { index: false } };

export default async function ConfirmationPage({ params }: Props) {
  const { locale, number } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDictionary(locale);
  const jar = await cookies();
  let email: string | undefined;
  try {
    const c = JSON.parse(jar.get(LAST_ORDER_COOKIE)?.value ?? "{}");
    if (c.number === number) email = c.email;
  } catch { /* no cookie */ }
  const order = email ? await (await getProvider()).getOrderByNumber(number, email) : null;

  if (!order) {
    return (
      <section className="container-edel py-24 text-center">
        <h1 className="display-md text-green">{d.tracking.title}</h1>
        <p className="lede mt-4">{d.tracking.body}</p>
        <Link href={href(locale, "/order-tracking")} className="btn-primary mt-8">{d.confirmation.track}</Link>
      </section>
    );
  }

  return (
    <>
      <section className="texture-linen bg-green text-ivory">
        <div className="container-edel py-16 text-center lg:py-24">
          <Reveal>
            <Monogram className="mx-auto h-16 w-16 text-gold" />
            <p className="eyebrow mt-8 text-gold-soft">{d.confirmation.eyebrow}</p>
            <h1 className="display-lg mt-4 text-ivory">{d.confirmation.title}</h1>
            <p className="mx-auto mt-5 max-w-lg text-base text-ivory/80 sm:text-lg">{fmt(d.confirmation.body, { email: order.email })}</p>
            <p className="mt-8 inline-flex items-center gap-3 border border-gold/60 px-6 py-3">
              <span className="text-[11px] uppercase tracking-[0.2em] text-gold-soft [dir=rtl]_&:tracking-normal">{d.confirmation.orderNumber}</span>
              <span className="font-latin text-lg text-ivory">{order.number}</span>
              {order.isTest && <span className="rounded-sm bg-gold/20 px-2 py-0.5 text-[10px] uppercase tracking-wider text-gold-soft">{d.confirmation.testBadge}</span>}
            </p>
          </Reveal>
        </div>
      </section>
      <section className="container-edel py-12 lg:py-16">
        <OrderSummary order={order} locale={locale} />
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Link href={href(locale, "/order-tracking")} className="btn-outline">{d.confirmation.track}</Link>
          <Link href={href(locale, "/shop")} className="btn-primary">{d.confirmation.continue}</Link>
        </div>
      </section>
    </>
  );
}
