import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/clinic";
import { getLocalePath, type Locale } from "@/config/site";
import type { SiteDictionary } from "@/content";
import { BrandMark } from "@/components/ui/BrandMark";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";

interface HeaderProps {
  locale: Locale;
  dictionary: SiteDictionary;
}

export function Header({ locale, dictionary }: HeaderProps) {
  const homeHref = getLocalePath(locale);
  const whatsappUrl = buildWhatsAppUrl(locale);

  return (
    <header className="sticky top-0 z-40 h-[var(--header-height)] border-b border-border/90 bg-ivory/95 backdrop-blur-md">
      <div className="site-container flex h-full items-center justify-between gap-4">
        <a
          href={homeHref}
          className="inline-flex min-h-[44px] items-center rounded-lg pr-2 no-underline"
        >
          <BrandMark />
          <span className="sr-only"> — {dictionary.accessibility.homeLinkLabel}</span>
        </a>

        <nav
          aria-label={dictionary.accessibility.primaryNavLabel}
          className="hidden items-center gap-7 lg:flex"
        >
          {dictionary.nav.items.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-ink/85 transition-colors hover:text-forest"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <LanguageSwitcher
            currentLocale={locale}
            accessibility={dictionary.accessibility}
          />
          <div className="hidden lg:block">
            <Button
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="md"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{dictionary.nav.primaryCta}</span>
            </Button>
          </div>
          <MobileMenu locale={locale} dictionary={dictionary} />
        </div>
      </div>
    </header>
  );
}
