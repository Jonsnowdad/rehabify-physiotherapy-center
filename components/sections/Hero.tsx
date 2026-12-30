import { ArrowDownRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildPhoneUrl, buildWhatsAppUrl, clinicConfig } from "@/config/clinic";
import type { Locale } from "@/config/site";
import type { SiteDictionary } from "@/content";
import { Button } from "@/components/ui/Button";
import { HeroVisual } from "@/components/motion/HeroVisual";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface HeroProps {
  locale: Locale;
  dictionary: SiteDictionary;
}

export function Hero({ locale, dictionary }: HeroProps) {
  const whatsappUrl = buildWhatsAppUrl(locale);
  const phoneUrl = buildPhoneUrl();

  return (
    <section
      id="top"
      className="relative overflow-x-clip border-b border-border bg-ivory py-12 sm:py-16 lg:py-24"
    >
      <div className="site-container grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Typography & direct conversion paths (always first on mobile) */}
        <div className="lg:col-span-7">
          <div className="rehabify-hero-stagger">
            <SectionLabel>{dictionary.hero.eyebrow}</SectionLabel>
          </div>

          <h1
            style={{ animationDelay: "60ms" }}
            className="rehabify-hero-stagger mt-4 max-w-[16ch] text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.025em] text-forest sm:text-[3.125rem] lg:text-[4rem]"
          >
            {dictionary.hero.headline}
          </h1>

          <p
            style={{ animationDelay: "120ms" }}
            className="rehabify-hero-stagger mt-6 max-w-[54ch] text-base leading-relaxed text-ink/85 sm:text-lg lg:text-[1.1875rem]"
          >
            {dictionary.hero.subheadline}
          </p>

          <div
            style={{ animationDelay: "150ms" }}
            className="rehabify-hero-stagger mt-5 inline-flex items-center gap-2 text-sm font-medium text-muted"
          >
            <MapPin className="h-4 w-4 shrink-0 text-clay" aria-hidden="true" />
            <span>{dictionary.hero.locationContext}</span>
          </div>

          <div
            style={{ animationDelay: "190ms" }}
            className="rehabify-hero-stagger mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Button
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{dictionary.hero.primaryCta}</span>
            </Button>

            <Button
              href="#care-areas"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              <span>{dictionary.hero.secondaryCta}</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Button>
          </div>

          {/* Direct secondary call link + transparent booking expectation */}
          <div
            style={{ animationDelay: "230ms" }}
            className="rehabify-hero-stagger mt-6 flex flex-col gap-3 border-t border-border/80 pt-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <a
              href={phoneUrl}
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-forest hover:underline"
            >
              <Phone className="h-4 w-4 shrink-0 text-clay" aria-hidden="true" />
              <span>
                {dictionary.nav.callCta}:{" "}
                {clinicConfig.contact.callPhone.value.display}
              </span>
            </a>
            <p className="max-w-sm text-xs leading-relaxed text-muted">
              {dictionary.hero.bookingNote}
            </p>
          </div>
        </div>

        {/* Right column (desktop) / below CTAs (mobile): Abstract movement motif */}
        <div
          style={{ animationDelay: "140ms" }}
          className="rehabify-hero-stagger mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
        >
          <HeroVisual
            alt={dictionary.hero.visualAlt}
            caption={dictionary.hero.visualCaption}
          />
        </div>
      </div>
    </section>
  );
}
