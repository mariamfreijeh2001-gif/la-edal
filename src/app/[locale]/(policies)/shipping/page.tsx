import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PolicyPage } from "@/components/content/PolicyPage";
import { getDictionary, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDictionary(locale);
  return pageMetadata({ locale, path: "/shipping", title: d.policies.shipping.title, description: d.policies.draftNotice });
}
export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <PolicyPage locale={locale} kind="shipping" />;
}
