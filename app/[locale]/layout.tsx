import type { Metadata } from "next";
import { Manrope, Noto_Sans_Devanagari } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import {
  getLocalePath,
  isSupportedLocale,
  siteConfig,
  SUPPORTED_LOCALES,
} from "@/config/site";
import { getDictionary } from "@/content";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StagingNotice } from "@/components/layout/StagingNotice";
import "../globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) {
    return {};
  }

  const dictionary = getDictionary(locale);
  const metadataBase = new URL(siteConfig.baseUrl);

  return {
    metadataBase,
    title: dictionary.meta.title,
    description: dictionary.meta.description,
    alternates: {
      canonical: getLocalePath(locale),
      languages: {
        en: getLocalePath("en"),
        hi: getLocalePath("hi"),
        "x-default": getLocalePath("en"),
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "hi" ? "hi_IN" : "en_IN",
      alternateLocale: locale === "hi" ? ["en_IN"] : ["hi_IN"],
      siteName: dictionary.meta.siteName,
      title: dictionary.meta.title,
      description: dictionary.meta.description,
      url: getLocalePath(locale),
    },
    robots: siteConfig.isStagingPreview
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);

  return (
    <html
      lang={locale}
      className={`${manrope.variable} ${notoDevanagari.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-ivory text-ink antialiased">
        <a href="#main-content" className="skip-link">
          {dictionary.accessibility.skipToContent}
        </a>
        <StagingNotice dictionary={dictionary} />
        <Header locale={locale} dictionary={dictionary} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer locale={locale} dictionary={dictionary} />
      </body>
    </html>
  );
}
