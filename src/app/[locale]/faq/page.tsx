import Link from "next/link";
import { PageHeader } from "@/components/editorial/PageHeader";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/motion/Reveal";
import { getDictionary, href, localeMetadata, resolveLocale } from "@/lib/i18n";
import { jsonLdString } from "@/lib/url";
import { ALLOW_INDEXING } from "@/config/site";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => localeMetadata(params, (_, d) => ({ path: "/faq", title: d.faq.seoTitle, description: d.faq.seoDescription }));
export default async function FaqPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: d.faq.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })) };
  return (
    <>
      {/* Published only once the answers are approved: draft answers must not reach rich results. */}
      {ALLOW_INDEXING && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqLd) }} />}
      <PageHeader eyebrow={d.faq.eyebrow} title={d.faq.title} body={d.faq.body} crumbs={[{ label: d.common.home, href: href(locale, "/") }, { label: d.footer.faqs }]} />
      <section className="container-edel py-12 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal><Accordion items={d.faq.items.map((i) => ({ title: i.q, content: <p>{i.a}</p> }))} /></Reveal>
          <div className="mt-14 border border-line bg-white/50 p-8 text-center">
            <p className="font-display text-xl text-green">{d.contact.title}</p>
            <p className="mt-2 text-sm text-stone">{d.contact.body}</p>
            <Link href={href(locale, "/contact")} className="btn-outline mt-6">{d.footer.contact}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
