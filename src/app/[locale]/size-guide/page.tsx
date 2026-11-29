import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/motion/Reveal";
import { RulerIcon } from "@/components/icons";
import { getDictionary, href, isLocale } from "@/lib/i18n";
import { SIZES } from "@/lib/types";
import { pageMetadata } from "@/lib/seo/metadata";

/** General reference chart (cm). Final garment measurements to be confirmed with production. */
const chart: Record<string, { bust: string; waist: string; hips: string }> = {
  XS: { bust: "80–84", waist: "62–66", hips: "86–90" },
  S: { bust: "84–88", waist: "66–70", hips: "90–94" },
  M: { bust: "88–92", waist: "70–74", hips: "94–98" },
  L: { bust: "92–97", waist: "74–79", hips: "98–103" },
  XL: { bust: "97–103", waist: "79–85", hips: "103–109" },
};

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDictionary(locale);
  return pageMetadata({ locale, path: "/size-guide", title: d.footer.sizeGuide, description: d.sizeGuide.body });
}
export default async function SizeGuidePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDictionary(locale);
  const how = [[d.sizeGuide.bust, d.sizeGuide.bustHow], [d.sizeGuide.waist, d.sizeGuide.waistHow], [d.sizeGuide.hips, d.sizeGuide.hipsHow], [d.sizeGuide.length, d.sizeGuide.lengthHow]];
  return (
    <>
      <PageHeader eyebrow={d.sizeGuide.eyebrow} title={d.sizeGuide.title} body={d.sizeGuide.body} crumbs={[{ label: d.common.home, href: href(locale, "/") }, { label: d.footer.sizeGuide }]} />
      <section className="container-edel grid gap-14 py-14 lg:grid-cols-[1fr_1fr] lg:gap-20 lg:py-20">
        <Reveal>
          <div className="overflow-hidden border border-line bg-white/50">
            <table className="w-full text-sm">
              <thead className="bg-green text-ivory">
                <tr>
                  <th className="px-5 py-4 text-start text-[11px] font-normal uppercase tracking-[0.18em] [dir=rtl]_&:tracking-normal">{d.sizeGuide.sizeHeader}</th>
                  {[d.sizeGuide.bust, d.sizeGuide.waist, d.sizeGuide.hips].map((h) => <th key={h} className="px-5 py-4 text-start text-[11px] font-normal uppercase tracking-[0.18em] [dir=rtl]_&:tracking-normal">{h} <span className="normal-case tracking-normal text-gold-soft">({d.sizeGuide.cm})</span></th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {SIZES.map((s) => (
                  <tr key={s} className="hover:bg-ivory-deep/50">
                    <td className="px-5 py-4 font-latin text-green">{s}</td>
                    <td className="px-5 py-4 font-latin">{chart[s].bust}</td>
                    <td className="px-5 py-4 font-latin">{chart[s].waist}</td>
                    <td className="px-5 py-4 font-latin">{chart[s].hips}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-stone">{d.sizeGuide.note}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="flex items-center gap-3 font-display text-2xl text-green"><RulerIcon className="h-6 w-6 text-gold" />{d.sizeGuide.howTo}</h2>
          <ol className="mt-8 space-y-6">
            {how.map(([t, b], i) => (
              <li key={t} className="flex gap-5 border-t border-line pt-6">
                <span className="font-latin text-xs text-gold">0{i + 1}</span>
                <div><p className="font-display text-base text-green">{t}</p><p className="mt-1 text-sm leading-relaxed text-stone">{b}</p></div>
              </li>
            ))}
          </ol>
          <div className="mt-10 border border-gold/40 bg-gold/5 p-6 text-sm text-green">
            {d.sizeGuide.help} <Link href={href(locale, "/contact")} className="underline underline-offset-4 hover:text-bordeaux">{d.footer.contact}</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
