import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { AccountPanel } from "@/components/account/AccountPanel";
import { getDictionary, href, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDictionary(locale);
  return { ...pageMetadata({ locale, path: "/account", title: d.account.title, description: d.account.body }), robots: { index: false } };
}
export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDictionary(locale);
  return (
    <>
      <PageHeader eyebrow={d.nav.account} title={d.account.title} crumbs={[{ label: d.common.home, href: href(locale, "/") }, { label: d.account.title }]} />
      <AccountPanel />
    </>
  );
}
