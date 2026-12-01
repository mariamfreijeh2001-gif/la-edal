import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { fontVariables } from "@/lib/fonts";
import { getDictionary, isLocale, dirOf, locales } from "@/lib/i18n";
import { getProvider } from "@/services/data/provider";
import { I18nProvider } from "@/components/providers/I18nProvider";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LazyBagDrawer as BagDrawer } from "@/features/cart/components/LazyBagDrawer";
import { pageMetadata, SITE_URL } from "@/lib/seo/metadata";
import { BRAND } from "@/constants/index";
import { organisationJsonLd } from "@/lib/seo/jsonld";
import { cn } from "@/lib/utils";
import { jsonLdString } from "@/lib/url";
import { Toaster } from "@/components/ui/Toast";
import { DocumentAttributes } from "@/components/providers/DocumentAttributes";
import { Pointer } from "@/components/motion/Pointer";

export const viewport: Viewport = { themeColor: BRAND.green, width: "device-width", initialScale: 1, viewportFit: "cover" };

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = getDictionary(locale);
  return {
    metadataBase: new URL(SITE_URL),
    ...pageMetadata({ locale, path: "/", title: d.meta.homeTitle, description: d.meta.homeDescription, noSuffix: true }),
    applicationName: "LA EDEL",
    icons: { icon: "/assets/icons/icon.svg", apple: "/assets/icons/apple-touch-icon.png" },
    manifest: "/manifest.webmanifest",
    appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "LA EDEL" },
  };
}

/**
 * The storefront shell: one header, the page, the footer. On phones there is
 * no tab bar and no splash loader; the header carries menu, wordmark and bag,
 * and a page adds at most one contextual sticky action of its own.
 */
export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const provider = await getProvider();
  const [settings, categories] = await Promise.all([provider.getSettings(), provider.listCategories()]);

  return (
    <html lang={locale} dir={dirOf(locale)} className={cn(fontVariables)} suppressHydrationWarning>
      <body className="min-h-screen bg-ivory text-ink">
        {/* lang/dir/fonts are repeated on this wrapper so the storefront shell stays styled when Next serves a 404 in its bare document. */}
        <div lang={locale} dir={dirOf(locale)} className={cn(fontVariables, "min-h-screen bg-ivory text-ink")}>
        <DocumentAttributes lang={locale} dir={dirOf(locale)} className={fontVariables} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(organisationJsonLd(settings)) }} />
        <I18nProvider locale={locale} dict={dict}>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-loader focus:bg-green focus:px-4 focus:py-2 focus:text-ivory">{dict.common.skipToContent}</a>
          <AnnouncementBar text={settings.announcement[locale] || dict.announcement} />
          <Header categories={categories.filter((c) => c.kind === "dresses")} />
          <main id="main">{children}</main>
          <Footer locale={locale} settings={settings} categories={categories} />
          <BagDrawer />
          <Toaster />
          <Pointer />
        </I18nProvider>
        </div>
      </body>
    </html>
  );
}
