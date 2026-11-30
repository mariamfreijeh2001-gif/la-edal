import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionPage } from "@/features/collections/components/CollectionPage";
import { findCategory, activeCategories } from "@/services/data/seed/categories";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ locale: string; category: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

const heroes: Record<string, string> = {
  "evening-dresses": "/assets/campaigns/campaign-gold.webp",
  "occasion-dresses": "/assets/campaigns/campaign-rose.webp",
  "everyday-elegance": "/assets/products/isabelle/01.webp",
};
const seoTitles: Record<string, { en: string; ar: string }> = {
  "evening-dresses": { en: "Evening Dresses in Qatar — Elegant Evening Gowns", ar: "فساتين سهرة في قطر — فساتين سهرة أنيقة" },
  "occasion-dresses": { en: "Occasion Dresses in Qatar — Dresses for Celebrations", ar: "فساتين مناسبات في قطر — فساتين للاحتفالات" },
  "everyday-elegance": { en: "Everyday Elegance — Refined Dresses for Every Day", ar: "أناقة كلّ يوم — فساتين راقية لكلّ يوم" },
};

export function generateStaticParams() {
  return locales.flatMap((locale) => activeCategories().filter((c) => c.kind === "dresses").map((c) => ({ locale, category: c.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, category } = await params;
  const cat = findCategory(category);
  if (!isLocale(locale) || !cat) return {};
  return pageMetadata({ locale, path: `/${cat.slug}`, title: seoTitles[cat.slug]?.[locale] ?? cat.name[locale], description: cat.description[locale], image: heroes[cat.slug] });
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { locale, category } = await params;
  const cat = findCategory(category);
  if (!isLocale(locale) || !cat || cat.kind !== "dresses") notFound();
  const d = getDictionary(locale);
  return (
    <CollectionPage
      locale={locale} category={cat.slug} eyebrow={d.nav.dresses} title={cat.name[locale]} body={cat.description[locale]}
      heroImage={heroes[cat.slug]} searchParams={await searchParams}
      breadcrumb={{ label: cat.name[locale] }}
    />
  );
}
