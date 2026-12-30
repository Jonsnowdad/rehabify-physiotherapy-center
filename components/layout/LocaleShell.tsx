import { Manrope, Noto_Sans_Devanagari } from "next/font/google";
import type { ReactNode } from "react";
import type { Locale } from "@/config/site";
import { getDictionary } from "@/content";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StagingNotice } from "@/components/layout/StagingNotice";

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

interface LocaleShellProps {
  locale: Locale;
  children: ReactNode;
}

export function LocaleShell({ locale, children }: LocaleShellProps) {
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
