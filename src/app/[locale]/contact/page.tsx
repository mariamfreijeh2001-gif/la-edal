import Image from "next/image";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactForm } from "@/features/contact/components/ContactForm";
import { WhatsAppIcon, InstagramIcon } from "@/components/icons";
import { getProvider } from "@/services/data/provider";
import { getDictionary, href, localeMetadata, resolveLocale } from "@/lib/i18n";

type Props = { params: Promise<{ locale: string }> };
export const generateMetadata = ({ params }: Props) => localeMetadata(params, (_, d) => ({ path: "/contact", title: d.contact.seoTitle, description: d.contact.seoDescription, noSuffix: true }));

/**
 * Customer care: a calm split opening with the house's stationery, the three
 * ways to reach the house, then the form beside the pages that answer the
 * usual questions. Contact details appear as the business confirms them;
 * until then each way says so plainly.
 */
export default async function ContactPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const d = getDictionary(locale);
  const s = await (await getProvider()).getSettings();
  const wa = s.business.whatsapp ? `https://wa.me/${s.business.whatsapp.replace(/\D/g, "")}` : null;

  return (
    <>
      {/* ── The opening: the words beside the house's stationery ── */}
      <section className="bg-ivory">
        <div className="grid lg:grid-cols-12">
          <div className="relative order-1 aspect-[4/5] overflow-hidden bg-ivory-deep sm:aspect-[5/4] lg:order-2 lg:col-span-6 lg:aspect-auto lg:h-[min(72svh,720px)]">
            <Image src="/assets/packaging/paper-details.webp" alt={d.contact.photoAlt} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover object-[55%_50%]" />
          </div>
          <div className="order-2 flex flex-col justify-center px-5 pb-12 pt-8 sm:px-8 lg:order-1 lg:col-span-6 lg:px-12 lg:py-16 xl:px-16">
            <Breadcrumbs items={[{ label: d.common.home, href: href(locale, "/") }, { label: d.contact.eyebrow }]} />
            <p className="eyebrow mt-8">{d.contact.careEyebrow}</p>
            <h1 className="display-xl mt-3 max-w-[12ch] text-green">{d.contact.title}</h1>
            <p className="mt-6 max-w-[40ch] font-serif text-[17px] leading-relaxed text-stone lg:text-[18px]">{d.contact.lede}</p>
          </div>
        </div>
      </section>

      {/* ── Three ways to reach the house ── */}
      <section className="border-t border-line bg-ivory">
        <div className="container-edel py-14 md:py-20">
          <h2 className="eyebrow">{d.contact.waysTitle}</h2>
          <ul className="mt-6 grid border-t border-line md:grid-cols-3 md:gap-10">
            {d.contact.ways.map((w, i) => (
              <li key={w.title} className="border-b border-line py-6 md:border-b-0 md:pt-8">
                <h3 className="font-serif text-[24px] font-normal normal-case leading-tight tracking-normal text-green md:text-[26px]">{w.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-stone">{w.body}</p>
                {i === 1 && wa && <a href={wa} className="caps-sm mt-4 inline-flex items-center gap-2 text-green hover:text-bordeaux"><WhatsAppIcon className="h-4 w-4" /><span className="font-latin">{s.business.whatsapp}</span></a>}
                {i === 0 && s.business.email && <a href={`mailto:${s.business.email}`} className="caps-sm mt-4 inline-block text-green hover:text-bordeaux">{s.business.email}</a>}
                {i === 2 && s.business.addressLine && <p className="mt-4 text-sm text-ink">{s.business.addressLine}, {s.business.city}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── The form ── */}
      <section className="border-t border-line bg-ivory">
        <div className="container-edel py-14 lg:py-20">
          <div className="max-w-3xl">
            <h2 className="display-md text-green">{d.contact.title}</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone">{d.contact.body}</p>
            <div className="mt-8"><ContactForm /></div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              {s.social.instagram && <a href={s.social.instagram} target="_blank" rel="noreferrer" className="caps-sm inline-flex items-center gap-2 text-green hover:text-bordeaux"><InstagramIcon className="h-4 w-4" />Instagram</a>}
              <p className="text-xs leading-relaxed text-stone">{d.contact.careNote}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
