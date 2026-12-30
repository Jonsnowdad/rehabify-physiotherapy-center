"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { getLocalePath, isSupportedLocale } from "@/config/site";
import { getDictionary } from "@/content";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const params = useParams<{ locale?: string }>();
  const locale =
    typeof params?.locale === "string" && isSupportedLocale(params.locale)
      ? params.locale
      : "en";
  const dictionary = getDictionary(locale);

  useEffect(() => {
    console.error("Route error boundary triggered:", error);
  }, [error]);

  return (
    <section className="py-20 sm:py-28">
      <div className="site-container max-w-2xl text-center">
        <SectionLabel>{dictionary.errorPage.eyebrow}</SectionLabel>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-forest sm:text-4xl">
          {dictionary.errorPage.heading}
        </h1>
        <p className="mt-4 text-base text-muted">{dictionary.errorPage.body}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button onClick={reset} variant="primary" size="lg">
            {dictionary.errorPage.retryCta}
          </Button>
          <Button href={getLocalePath(locale)} variant="secondary" size="lg">
            {dictionary.errorPage.homeCta}
          </Button>
        </div>
      </div>
    </section>
  );
}
