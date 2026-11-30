import { PolicyPage } from "@/components/editorial/PolicyPage";
import { localeMetadata, resolveLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => localeMetadata(params, (_, d) => ({ path: "/shipping", title: d.policies.shipping.seoTitle, description: d.policies.shipping.seoDescription }));
export default async function Page({ params }: Props) {
  const locale = await resolveLocale(params);
  return <PolicyPage locale={locale} kind="shipping" />;
}
