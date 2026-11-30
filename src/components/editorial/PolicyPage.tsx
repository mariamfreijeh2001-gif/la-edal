import { PageHeader } from "@/components/editorial/PageHeader";
import { RichText } from "@/components/editorial/RichText";
import { getProvider } from "@/services/data/provider";
import { getDictionary, href } from "@/lib/i18n";
import type { Locale, SiteContent } from "@/types/index";

export async function PolicyPage({ locale, kind }: { locale: Locale; kind: keyof SiteContent["policies"] }) {
  const d = getDictionary(locale);
  const content = await (await getProvider()).getContent();
  const policy = content.policies[kind];
  const meta = d.policies[kind];
  const date = new Date(policy.updatedAt).toLocaleDateString(locale === "ar" ? "ar-QA" : "en-GB", { year: "numeric", month: "long", day: "numeric" });
  return (
    <>
      <PageHeader eyebrow={meta.eyebrow} title={policy.title[locale] || meta.title} crumbs={[{ label: d.common.home, href: href(locale, "/") }, { label: meta.title }]} />
      <section className="container-edel py-12 lg:py-16">
        <div className="mx-auto max-w-3xl">
          {!policy.approved && <p className="mb-8 border border-gold/50 bg-gold/10 px-4 py-3 text-xs text-green">{d.policies.draftNotice}</p>}
          <RichText body={policy.body[locale]} />
          <p className="mt-10 border-t border-line pt-4 text-xs text-stone">{d.policies.lastUpdated}: {date}</p>
        </div>
      </section>
    </>
  );
}
