import { CollectionPage } from "@/features/collections/components/CollectionPage";
import { getDictionary, localeMetadata, resolveLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export const generateMetadata = ({ params }: Props) => localeMetadata(params, (locale, d) => ({ path: "/shop", title: locale === "ar" ? "تسوّقي كلّ الفساتين — فساتين نسائية أنيقة في قطر" : "Shop All Dresses — Elegant Women's Dresses in Qatar",
    description: locale === "ar" ? "تسوّقي مجموعة لا إيدل الكاملة من الفساتين النسائية الأنيقة في الدوحة، قطر." : `${d.shop.allBody} Online dress shopping in Doha, Qatar.`,
  }));

export default async function ShopPage({ params, searchParams }: Props) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  return <CollectionPage locale={locale} eyebrow={d.shop.allEyebrow} title={d.shop.allTitle} body={d.shop.allBody} heroImage="/assets/campaigns/hero.webp" searchParams={await searchParams} />;
}
