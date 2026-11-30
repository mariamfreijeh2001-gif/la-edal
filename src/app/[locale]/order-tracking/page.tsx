import { PageHeader } from "@/components/editorial/PageHeader";
import { TrackingForm } from "@/features/orders/components/TrackingForm";
import { getDictionary, href, localeMetadata, resolveLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => localeMetadata(params, (_, d) => ({ path: "/order-tracking", title: d.tracking.title, description: d.tracking.body, noindex: true }));
export default async function Page({ params }: Props) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  return (
    <>
      <PageHeader eyebrow={d.nav.customerCare} title={d.tracking.title} body={d.tracking.body} crumbs={[{ label: d.common.home, href: href(locale, "/") }, { label: d.tracking.title }]} />
      <section className="container-edel py-12 lg:py-16"><TrackingForm /></section>
    </>
  );
}
