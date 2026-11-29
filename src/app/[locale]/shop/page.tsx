import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionPage } from "@/components/shop/CollectionPage";
import { getDictionary, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDictionary(locale);
  return pageMetadata({
    locale, path: "/shop", title: locale === "ar" ? "تسوّقي كلّ الفساتين — فساتين نسائية أنيقة في قطر" : "Shop All Dresses — Elegant Women's Dresses in Qatar",
    description: locale === "ar" ? "تسوّقي مجموعة لا إيدل الكاملة من الفساتين النسائية الأنيقة في الدوحة، قطر." : `${d.shop.allBody} Online dress shopping in Doha, Qatar.`,
  });
}

export default async function ShopPage({ params, searchParams }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDictionary(locale);
  return <CollectionPage locale={locale} eyebrow={d.shop.allEyebrow} title={d.shop.allTitle} body={d.shop.allBody} heroImage="/campaign/hero.webp" searchParams={await searchParams} />;
}
