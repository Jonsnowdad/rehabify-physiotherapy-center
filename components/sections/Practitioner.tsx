import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, clinicConfig } from "@/config/clinic";
import type { Locale } from "@/config/site";
import type { SiteDictionary } from "@/content";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface PractitionerProps {
  locale: Locale;
  dictionary: SiteDictionary;
}

export function Practitioner({ locale, dictionary }: PractitionerProps) {
  const { practitioner } = dictionary;
  const practitionerName = clinicConfig.practitioner.displayName.value[locale];
  const verifiedCredentials = clinicConfig.practitioner.credentials.value?.[locale];
  const whatsappUrl = buildWhatsAppUrl(locale);

  return (
    <section
      id="about"
      aria-labelledby="practitioner-heading"
      className="border-b border-border bg-paper py-16 sm:py-20 lg:py-28"
    >
      <div className="site-container grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <Reveal className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <PlaceholderFrame
            title={practitioner.portraitPlaceholderTitle}
            note={practitioner.portraitPlaceholderNote}
            aspectClass="aspect-[4/5]"
          />
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <SectionLabel>{practitioner.eyebrow}</SectionLabel>
          <h2
            id="practitioner-heading"
            className="mt-3.5 text-[1.75rem] font-semibold leading-[1.16] tracking-[-0.02em] text-forest sm:text-[2.25rem] lg:text-[2.625rem]"
          >
            {practitionerName}
          </h2>
          <p className="mt-2 text-base font-medium text-muted">
            {verifiedCredentials ?? practitioner.roleFallback}
          </p>

          <div className="mt-8 space-y-6 border-t border-border pt-7">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                {practitioner.credentialsPendingLabel}
              </h3>
              <p className="mt-2 max-w-[56ch] text-[0.96875rem] leading-relaxed text-ink/85">
                {practitioner.credentialsPendingBody}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-ivory p-5 sm:p-6">
              <h3 className="text-sm font-semibold text-forest">
                {practitioner.bioPendingTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {practitioner.bioPendingBody}
              </p>
            </div>
          </div>

          <div className="mt-8">
            <Button
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="lg"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{dictionary.hero.primaryCta}</span>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
