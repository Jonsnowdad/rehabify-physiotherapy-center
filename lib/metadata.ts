import type { Metadata } from "next";
import { getLocalePath, siteConfig, type Locale } from "@/config/site";
import { getDictionary } from "@/content";

export function buildLocaleMetadata(locale: Locale): Metadata {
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
