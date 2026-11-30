import { CheckoutForm } from "@/features/checkout/components/CheckoutForm";
import { getProvider } from "@/services/data/provider";
import { localeMetadata, resolveLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => localeMetadata(params, (locale, d) => ({ path: "/checkout", title: d.checkout.title, description: d.checkout.guest, noindex: true }));
export default async function Page({ params }: Props) {
  await resolveLocale(params);
  const settings = await (await getProvider()).getSettings();
  return <CheckoutForm settings={settings} />;
}
