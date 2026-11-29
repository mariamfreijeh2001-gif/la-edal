import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/content/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppIcon, InstagramIcon } from "@/components/icons";
import { getProvider } from "@/lib/data/provider";
import { getDictionary, href, isLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDictionary(locale);
  return pageMetadata({ locale, path: "/contact", title: d.contact.eyebrow, description: d.contact.body });
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDictionary(locale);
  const s = await (await getProvider()).getSettings();
  const hasDetails = s.business.email || s.business.whatsapp || s.business.addressLine || s.social.instagram;
  return (
    <>
      <PageHeader tone="green" eyebrow={d.contact.eyebrow} title={d.contact.title} body={d.contact.body} crumbs={[{ label: d.common.home, href: href(locale, "/") }, { label: d.contact.eyebrow }]} />
      <section className="container-edel grid gap-14 py-14 lg:grid-cols-[1fr_340px] lg:gap-20 lg:py-20">
        <Reveal><ContactForm /></Reveal>
        <Reveal delay={0.1} className="h-fit border border-line bg-white/50 p-8">
          <h2 className="font-display text-xl text-green">{d.contact.detailsTitle}</h2>
          {hasDetails ? (
            <dl className="mt-6 space-y-5 text-sm">
              {s.business.email && <div><dt className="eyebrow">{d.contact.emailLabel}</dt><dd className="mt-1"><a href={`mailto:${s.business.email}`} className="text-green hover:text-bordeaux">{s.business.email}</a></dd></div>}
              {s.business.whatsapp && <div><dt className="eyebrow">{d.contact.whatsapp}</dt><dd className="mt-1"><a href={`https://wa.me/${s.business.whatsapp.replace(/\D/g, "")}`} className="inline-flex items-center gap-2 text-green hover:text-bordeaux"><WhatsAppIcon className="h-4 w-4" /><span className="font-latin">{s.business.whatsapp}</span></a></dd></div>}
              {s.business.addressLine && <div><dt className="eyebrow">{d.contact.location}</dt><dd className="mt-1 text-ink/80">{s.business.addressLine}, {s.business.city}</dd></div>}
              {s.social.instagram && <div><dt className="eyebrow">{d.footer.instagram}</dt><dd className="mt-1"><a href={s.social.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-green hover:text-bordeaux"><InstagramIcon className="h-4 w-4" />Instagram</a></dd></div>}
            </dl>
          ) : (
            <p className="mt-4 text-sm leading-relaxed text-stone">{d.contact.detailsBody}</p>
          )}
          <div className="mt-8 h-px bg-gold/50" />
          <p className="mt-6 text-xs leading-relaxed text-stone">{d.faq.items[6].a}</p>
        </Reveal>
      </section>
    </>
  );
}
