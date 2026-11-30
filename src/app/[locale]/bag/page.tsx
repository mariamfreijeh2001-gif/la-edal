import { BagPage } from "@/features/cart/components/BagPage";
import { localeMetadata, resolveLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => localeMetadata(params, (locale, d) => ({ path: "/bag", title: d.bag.title, description: d.bag.note, noindex: true }));
export default async function Page({ params }: Props) {
  await resolveLocale(params);
  return <BagPage />;
}
