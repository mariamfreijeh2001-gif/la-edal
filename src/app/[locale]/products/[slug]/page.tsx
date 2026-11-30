import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Accordion } from "@/components/ui/Accordion";
import { ProductView } from "@/features/products/components/ProductView";
import { ProductCard } from "@/features/products/components/ProductCard";
import { RecentlyViewed } from "@/features/products/components/RecentlyViewed";
import { WhatArrives } from "@/features/products/components/WhatArrives";
import { LazyQuickView as QuickView } from "@/features/products/components/LazyQuickView";
import { Reveal } from "@/components/motion/Reveal";
import { getProvider } from "@/services/data/provider";
import { getDictionary, href, isLocale, locales } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo/metadata";
import { jsonLdString } from "@/lib/url";
import { SHOW_SAMPLE_NOTICES } from "@/config/site";
import { breadcrumbJsonLd, productJsonLd } from "@/lib/seo/jsonld";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  const products = await (await getProvider()).listProducts();
  return locales.flatMap((locale) => products.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const product = await (await getProvider()).getProductBySlug(slug);
  if (!product) return {};
  return pageMetadata({ locale, path: `/products/${product.slug}`, title: product.seo.title[locale] || product.name[locale], description: product.seo.description[locale] || product.description[locale], image: product.images[0]?.url, noSuffix: Boolean(product.seo.title[locale]) });
}

export default async function ProductPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const provider = await getProvider();
  const product = await provider.getProductBySlug(slug);
  if (!product) notFound();
  const d = getDictionary(locale);
  const [category, settings] = await Promise.all([provider.getCategoryBySlug(product.categorySlug), provider.getSettings()]);
  const related = (await provider.listProducts({ category: product.categorySlug })).filter((p) => p.id !== product.id).slice(0, 4);
  const more = related.length < 4 ? (await provider.listProducts()).filter((p) => p.id !== product.id && !related.some((r) => r.id === p.id)).slice(0, 4 - related.length) : [];
  const jsonLd = productJsonLd(product, locale);
  const crumbs = [
    { label: d.common.home, href: href(locale, "/") },
    { label: d.product.breadcrumbShop, href: href(locale, "/shop") },
    ...(category ? [{ label: category.name[locale], href: href(locale, `/${category.slug}`) }] : []),
    { label: product.name[locale] },
  ];

  return (
    <>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd(crumbs.map((c) => ({ name: c.label, url: c.href })))) }} />
      <div className="container-edel pt-6 lg:pt-8">
        <Breadcrumbs items={crumbs} />
      </div>
      <ProductView product={product} categoryName={category?.name[locale] ?? ""} whatsapp={settings.business.whatsapp} sampleNote={SHOW_SAMPLE_NOTICES ? d.common.sampleBadge : ""}>
        <div className="mt-10">
          <Accordion
            items={[
              { title: d.product.description, content: <p>{product.description[locale]}</p> },
              { title: d.product.details, content: (
                <ul className="space-y-2">
                  {product.details.map((x, i) => <li key={i} className="flex items-start gap-3"><span className="mt-2 h-px w-4 shrink-0 bg-gold" />{x[locale]}</li>)}
                  <li className="flex items-start gap-3"><span className="mt-2 h-px w-4 shrink-0 bg-gold" />{d.common.colour}: {product.colorways.map((c) => c.name[locale]).join(" · ")}</li>
                </ul>
              ) },
              { title: d.product.care, content: <p className="text-stone">{d.product.careNote}</p> },
              { title: d.product.delivery, content: <p className="text-stone">{d.product.deliveryNote}</p> },
            ]}
          />
          {SHOW_SAMPLE_NOTICES && <p className="mt-6 text-xs text-stone">{d.product.sampleNote}</p>}
          <WhatArrives locale={locale} />
        </div>
      </ProductView>

      <section className="bg-ivory-deep/60">
        <div className="container-edel py-16 lg:py-24">
          <Reveal className="text-center">
            <p className="eyebrow">{d.common.youMayAlsoLove}</p>
            <h2 className="display-md mt-3 text-green">{d.home.newTitle}</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 lg:gap-x-6">
            {[...related, ...more].map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>
      <RecentlyViewed excludeSlug={product.slug} />
      <QuickView />
    </>
  );
}
