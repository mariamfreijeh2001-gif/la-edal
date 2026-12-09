import { CollectionPage } from "@/features/collections/components/CollectionPage";
import { getDictionary, localeMetadata, resolveLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export const generateMetadata = ({ params }: Props) => localeMetadata(params, (_, d) => ({ path: "/shop", title: d.shop.allSeoTitle, description: d.shop.allSeoDescription }));

export default async function ShopPage({ params, searchParams }: Props) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  return <CollectionPage locale={locale} heroImage="/assets/campaigns/owner/hero-all.webp" eyebrow={d.shop.allEyebrow} title={d.shop.allTitle} body={d.shop.allBody} searchParams={await searchParams} />;
}
