import type { MetadataRoute } from "next";
import { getLocalePath, siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.baseUrl.replace(/\/$/, "");
  const enUrl = `${base}${getLocalePath("en")}`;
  const hiUrl = `${base}${getLocalePath("hi")}`;

  return [
    {
      url: enUrl,
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          en: enUrl,
          hi: hiUrl,
        },
      },
    },
    {
      url: hiUrl,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: {
          en: enUrl,
          hi: hiUrl,
        },
      },
    },
  ];
}
