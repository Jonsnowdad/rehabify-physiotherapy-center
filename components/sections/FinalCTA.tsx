import { MessageCircle, Phone } from "lucide-react";
import { buildPhoneUrl, buildWhatsAppUrl, clinicConfig } from "@/config/clinic";
import type { Locale } from "@/config/site";
import type { SiteDictionary } from "@/content";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface FinalCTAProps {
  locale: Locale;
  dictionary: SiteDictionary;
}

export function FinalCTA({ locale, dictionary }: FinalCTAProps) {
  const { finalCta } = dictionary;
  const whatsappUrl = buildWhatsAppUrl(locale);
  const phoneUrl = buildPhoneUrl();

  return (
    <section
      id="enquire"
      aria-labelledby="final-cta-heading"
      className="surface-dark border-b border-sage/15 bg-forest py-16 text-ivory sm:py-20 lg:py-24"
    >
      <div className="site-container">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionLabel tone="dark">{finalCta.eyebrow}</SectionLabel>
              <h2
                id="final-cta-heading"
                className="mt-3.5 max-w-[22ch] text-[1.75rem] font-semibold leading-[1.16] tracking-[-0.02em] text-ivory sm:text-[2.25rem] lg:text-[2.5rem]"
              >
                {finalCta.heading}
              </h2>
              <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-sage sm:text-[1.0625rem]">
                {finalCta.body}
              </p>
            </div>

            <div className="lg:col-span-6 lg:flex lg:flex-col lg:items-end">
              <div className="flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap lg:w-auto lg:justify-end">
                <Button
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="onDark"
                  size="lg"
                  className="w-full whitespace-nowrap sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{finalCta.whatsappCta}</span>
                </Button>
                <Button
                  href={phoneUrl}
                  variant="onDarkOutline"
                  size="lg"
                  className="w-full whitespace-nowrap sm:w-auto"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {finalCta.callCta} · {clinicConfig.contact.callPhone.value.display}
                  </span>
                </Button>
              </div>
              <p className="mt-4 max-w-md text-xs leading-relaxed text-sage lg:text-right">
                {finalCta.note}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
