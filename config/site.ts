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

/**
 * Resolves the canonical site base URL in priority order:
 * 1. Explicit NEXT_PUBLIC_SITE_URL (custom domain in Stage 9)
 * 2. Vercel production domain (VERCEL_PROJECT_PRODUCTION_URL)
 * 3. Vercel preview deployment URL (VERCEL_URL)
 * 4. Local development fallback
 */
export function resolveSiteBaseUrl(
  env: Record<string, string | undefined> = process.env
): string {
  const explicit = env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/$/, "");
  }

  const vercelProd = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/^https?:\/\//, "").replace(/\/$/, "")}`;
  }

  const vercelPreview = env.VERCEL_URL?.trim();
  if (vercelPreview) {
    return `https://${vercelPreview.replace(/^https?:\/\//, "").replace(/\/$/, "")}`;
  }

  return "http://localhost:3006";
}

export const siteConfig = {
  baseUrl: resolveSiteBaseUrl(),
  /**
   * Toggle NEXT_PUBLIC_STAGING_PREVIEW=false only after Gate 8 written client
   * approval and all pending placeholders are replaced with verified facts & assets.
   */
  isStagingPreview: process.env.NEXT_PUBLIC_STAGING_PREVIEW !== "false",
  analyticsEnabled: false,
} as const;
