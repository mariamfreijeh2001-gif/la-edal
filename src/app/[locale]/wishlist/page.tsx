import { PageHeader } from "@/components/editorial/PageHeader";
import { WishlistGrid } from "@/features/wishlist/components/WishlistGrid";
import { getDictionary, href, localeMetadata, resolveLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => localeMetadata(params, (locale, d) => ({ path: "/wishlist", title: d.wishlist.title, description: d.wishlist.emptyHint, noindex: true }));
export default async function Page({ params }: Props) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  return (
    <>
      <PageHeader eyebrow={d.nav.account} title={d.wishlist.title} crumbs={[{ label: d.common.home, href: href(locale, "/") }, { label: d.wishlist.title }]} />
      <section className="container-edel py-12 lg:py-16"><WishlistGrid /></section>
    </>
  );
}
