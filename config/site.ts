export const SUPPORTED_LOCALES = ["en", "hi"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export function isSupportedLocale(value: string): value is Locale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

/**
 * Returns the canonical public path for a locale.
 * English lives at "/" and Hindi lives at "/hi".
 */
export function getLocalePath(locale: Locale, hash?: string): string {
  const basePath = locale === DEFAULT_LOCALE ? "/" : `/${locale}`;
  if (!hash) return basePath;
  const cleanHash = hash.startsWith("#") ? hash : `#${hash}`;
  return `${basePath}${cleanHash}`;
}

export const siteConfig = {
  /**
   * Set NEXT_PUBLIC_SITE_URL in deployment environments once the production
   * domain is confirmed (Stage 9). Defaults to localhost for local staging.
   */
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /**
   * Toggle to false only after Gate 8 written client approval and all
   * pending placeholders are replaced with verified facts & assets.
   */
  isStagingPreview: process.env.NEXT_PUBLIC_STAGING_PREVIEW !== "false",
  analyticsEnabled: false,
} as const;
