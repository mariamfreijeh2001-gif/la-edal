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
  return pageMetadata({ locale, path: "/new-arrivals", title: d.shop.newTitle, description: d.home.newBody });
}

export default async function NewArrivalsPage({ params, searchParams }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDictionary(locale);
  return <CollectionPage locale={locale} newArrivals eyebrow={d.shop.newEyebrow} title={d.shop.newTitle} body={d.home.newBody} heroImage="/products/aurora/01.webp" searchParams={await searchParams} />;
}
