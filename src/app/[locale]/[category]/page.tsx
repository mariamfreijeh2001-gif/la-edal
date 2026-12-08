import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionPage } from "@/features/collections/components/CollectionPage";
import { getProvider } from "@/services/data/provider";
import { getDictionary, href, isLocale, locales, resolveLocale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ locale: string; category: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateStaticParams() {
  const categories = await (await getProvider()).listCategories();
  return locales.flatMap((locale) => categories.filter((c) => c.kind === "dresses").map((c) => ({ locale, category: c.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, category } = await params;
  if (!isLocale(locale)) return {};
  const cat = await (await getProvider()).getCategoryBySlug(category);
  if (!cat || cat.kind !== "dresses") return {};
  return pageMetadata({
    locale, path: `/${cat.slug}`,
    title: cat.seo?.title[locale] || cat.name[locale],
    description: cat.seo?.description[locale] || cat.description[locale],
    image: cat.heroImage ?? cat.image,
    noSuffix: Boolean(cat.seo?.title[locale]),
  });
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const locale = await resolveLocale(params);
  const { category } = await params;
  const provider = await getProvider();
  const cat = await provider.getCategoryBySlug(category);
  if (!cat || cat.kind !== "dresses") notFound();
  const parent = cat.parentSlug ? await provider.getCategoryBySlug(cat.parentSlug) : null;
  const d = getDictionary(locale);
  return (
    <CollectionPage
      locale={locale} category={cat.slug} heroImage={cat.heroImage} eyebrow={parent ? parent.name[locale] : d.nav.dresses} title={cat.name[locale]} body={cat.description[locale]} searchParams={await searchParams}
      parentCrumb={parent ? { label: parent.name[locale], href: href(locale, `/${parent.slug}`) } : undefined}
      breadcrumb={{ label: cat.name[locale] }}
    />
  );
}
