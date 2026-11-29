import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { TrackingForm } from "@/components/checkout/TrackingForm";
import { getDictionary, href, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDictionary(locale);
  return pageMetadata({ locale, path: "/order-tracking", title: d.tracking.title, description: d.tracking.body });
}
export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDictionary(locale);
  return (
    <>
      <PageHeader eyebrow={d.nav.customerCare} title={d.tracking.title} body={d.tracking.body} crumbs={[{ label: d.common.home, href: href(locale, "/") }, { label: d.tracking.title }]} />
      <section className="container-edel py-12 lg:py-16"><TrackingForm /></section>
    </>
  );
}
