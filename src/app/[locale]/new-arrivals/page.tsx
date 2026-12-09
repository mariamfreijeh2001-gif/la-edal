import { CollectionPage } from "@/features/collections/components/CollectionPage";
import { getDictionary, localeMetadata, resolveLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export const generateMetadata = ({ params }: Props) => localeMetadata(params, (locale, d) => ({ path: "/new-arrivals", title: d.shop.newSeoTitle, description: d.shop.newSeoDescription }));

export default async function NewArrivalsPage({ params, searchParams }: Props) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  return <CollectionPage locale={locale} newArrivals heroImage="/assets/campaigns/owner/hero-new.webp" eyebrow={d.shop.newEyebrow} title={d.shop.newTitle} body={d.shop.newBody} searchParams={await searchParams} />;
}
