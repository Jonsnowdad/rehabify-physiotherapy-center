import type { Metadata } from "next";
import { Manrope, Noto_Sans_Devanagari } from "next/font/google";
import { getLocalePath, siteConfig } from "@/config/site";
import { getDictionary } from "@/content";
import "./globals.css";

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

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: "404 — Page Not Found | Rehabify Physiotherapy Clinic",
  description: "The requested page could not be found.",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  const en = getDictionary("en");
  const hi = getDictionary("hi");

  return (
    <html lang="en" className={`${manrope.variable} ${notoDevanagari.variable}`}>
      <body className="flex min-h-screen items-center justify-center bg-ivory px-6 py-16 text-ink antialiased">
        <main className="mx-auto max-w-xl rounded-2xl border border-border bg-paper p-8 text-center shadow-xs sm:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            {en.notFound.eyebrow}
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-forest">
            {en.notFound.heading}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">{en.notFound.body}</p>
          <p lang="hi" className="mt-3 text-sm leading-relaxed text-muted">
            {hi.notFound.heading} {hi.notFound.body}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={getLocalePath("en")}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-forest px-6 py-2.5 text-sm font-semibold text-paper no-underline hover:bg-deep-forest"
            >
              {en.notFound.homeCta}
            </a>
            <a
              href={getLocalePath("hi")}
              lang="hi"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-forest/30 bg-ivory px-6 py-2.5 text-sm font-semibold text-forest no-underline hover:bg-pale-sage"
            >
              {hi.notFound.homeCta}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
