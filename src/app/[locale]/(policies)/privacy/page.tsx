import { PolicyPage } from "@/components/editorial/PolicyPage";
import { localeMetadata, resolveLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => localeMetadata(params, (_, d) => ({ path: "/privacy", title: d.policies.privacy.seoTitle, description: d.policies.privacy.seoDescription }));
export default async function Page({ params }: Props) {
  const locale = await resolveLocale(params);
  return <PolicyPage locale={locale} kind="privacy" />;
}
