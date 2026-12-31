"use client";

import type { MouseEvent } from "react";
import { getLocalePath, type Locale } from "@/config/site";
import type { SiteDictionary } from "@/content";

interface LanguageSwitcherProps {
  currentLocale: Locale;
  accessibility: SiteDictionary["accessibility"];
  onSwitchComplete?: () => void;
}

/**
 * Switches between English ("/") and Hindi ("/hi") while preserving
 * any active section hash (e.g., #visit) and ensuring <html lang> updates.
 */
export function LanguageSwitcher({
  currentLocale,
  accessibility,
  onSwitchComplete,
}: LanguageSwitcherProps) {
  function handleSwitch(event: MouseEvent<HTMLAnchorElement>, targetLocale: Locale) {
    if (targetLocale === currentLocale) {
      event.preventDefault();
      return;
    }
    if (typeof window !== "undefined") {
      event.preventDefault();
      const currentHash = window.location.hash || "";
      const destination = getLocalePath(targetLocale, currentHash);
      onSwitchComplete?.();
      window.location.assign(destination);
    }
  }

  return (
    <nav
      aria-label={accessibility.languageSwitcherLabel}
      className="inline-flex items-center rounded-full border border-border bg-paper p-0.5 text-xs font-semibold"
    >
      <a
        href={getLocalePath("en")}
        hrefLang="en"
        lang="en"
        aria-current={currentLocale === "en" ? "page" : undefined}
        onClick={(event) => handleSwitch(event, "en")}
        className={`inline-flex min-h-[36px] min-w-[40px] items-center justify-center rounded-full px-3 transition-colors ${
          currentLocale === "en"
            ? "bg-forest text-paper"
            : "text-muted hover:text-forest"
        }`}
      >
        <span>EN</span>
        <span className="sr-only"> ({accessibility.switchToEnglish})</span>
      </a>
      <a
        href={getLocalePath("hi")}
        hrefLang="hi"
        lang="hi"
        aria-current={currentLocale === "hi" ? "page" : undefined}
        onClick={(event) => handleSwitch(event, "hi")}
        className={`inline-flex min-h-[36px] min-w-[48px] items-center justify-center rounded-full px-3 transition-colors ${
          currentLocale === "hi"
            ? "bg-forest text-paper"
            : "text-muted hover:text-forest"
        }`}
      >
        <span>हिंदी</span>
        <span className="sr-only"> ({accessibility.switchToHindi})</span>
      </a>
    </nav>
  );
}
