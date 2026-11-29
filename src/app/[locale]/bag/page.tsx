import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BagPage } from "@/components/checkout/BagPage";
import { getDictionary, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDictionary(locale);
  return { ...pageMetadata({ locale, path: "/bag", title: d.bag.title, description: d.bag.note }), robots: { index: false } };
}
export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <BagPage />;
}
