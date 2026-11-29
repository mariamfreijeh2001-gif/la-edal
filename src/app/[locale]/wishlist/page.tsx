import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { WishlistGrid } from "@/components/account/WishlistGrid";
import { getDictionary, href, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDictionary(locale);
  return { ...pageMetadata({ locale, path: "/wishlist", title: d.wishlist.title, description: d.wishlist.emptyHint }), robots: { index: false } };
}
export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDictionary(locale);
  return (
    <>
      <PageHeader eyebrow={d.nav.account} title={d.wishlist.title} crumbs={[{ label: d.common.home, href: href(locale, "/") }, { label: d.wishlist.title }]} />
      <section className="container-edel py-12 lg:py-16"><WishlistGrid /></section>
    </>
  );
}
