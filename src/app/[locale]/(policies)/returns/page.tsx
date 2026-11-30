import { PolicyPage } from "@/components/editorial/PolicyPage";
import { localeMetadata, resolveLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => localeMetadata(params, (locale, d) => ({ path: "/returns", title: d.policies.returns.title, description: d.policies.draftNotice }));
export default async function Page({ params }: Props) {
  const locale = await resolveLocale(params);
  return <PolicyPage locale={locale} kind="returns" />;
}
