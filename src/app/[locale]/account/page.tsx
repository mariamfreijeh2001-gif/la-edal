import { PageHeader } from "@/components/editorial/PageHeader";
import { AccountPanel } from "@/features/account/components/AccountPanel";
import { getDictionary, href, localeMetadata, resolveLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => localeMetadata(params, (locale, d) => ({ path: "/account", title: d.account.title, description: d.account.body, noindex: true }));
export default async function Page({ params }: Props) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  return (
    <>
      <PageHeader eyebrow={d.nav.account} title={d.account.title} crumbs={[{ label: d.common.home, href: href(locale, "/") }, { label: d.account.title }]} />
      <AccountPanel />
    </>
  );
}
