import { Info, MessageCircle, Phone } from "lucide-react";
import { buildPhoneUrl, buildWhatsAppUrl, clinicConfig } from "@/config/clinic";
import type { Locale } from "@/config/site";
import type { SiteDictionary } from "@/content";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ServiceRow } from "@/components/ui/ServiceRow";

interface ServicesProps {
  locale: Locale;
  dictionary: SiteDictionary;
}

export function Services({ locale, dictionary }: ServicesProps) {
  const { services } = dictionary;
  const whatsappUrl = buildWhatsAppUrl(locale);
  const phoneUrl = buildPhoneUrl();
  const hasConfirmedServices = clinicConfig.confirmedServices.length > 0;

  return (
    <section
      id="care-areas"
      aria-labelledby="care-areas-heading"
      className="border-b border-border bg-ivory py-16 sm:py-20 lg:py-28"
    >
      <div className="site-container">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionLabel>{services.eyebrow}</SectionLabel>
              <h2
                id="care-areas-heading"
                className="mt-3.5 max-w-[22ch] text-[1.75rem] font-semibold leading-[1.16] tracking-[-0.02em] text-forest sm:text-[2.25rem] lg:text-[2.625rem]"
              >
                {services.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="max-w-[46ch] text-base leading-relaxed text-muted sm:text-[1.0625rem]">
                {services.intro}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Honest staging notice until Dr. Kritika confirms exact service offerings */}
        {!hasConfirmedServices ? (
          <Reveal delay={0.06}>
            <div className="mt-10 rounded-2xl border border-forest/20 bg-pale-sage/75 p-6 sm:p-8">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-forest/15 bg-paper text-forest">
                    <Info className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-forest">
                      {services.pendingNoticeTitle}
                    </h3>
                    <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink/85">
                      {services.pendingNoticeBody}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-3">
                  <Button
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="md"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{services.enquireRowCta}</span>
                  </Button>
                  <Button href={phoneUrl} variant="secondary" size="md">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{clinicConfig.contact.callPhone.value.display}</span>
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        ) : null}

        <Reveal delay={0.1}>
          <div className="mt-10 lg:mt-12">
            {services.placeholders.map((item, idx) => (
              <ServiceRow
                key={item.id}
                indexLabel={String(idx + 1).padStart(2, "0")}
                title={item.title}
                description={item.description}
                enquiryNote={item.enquiryNote}
                statusTag={!hasConfirmedServices ? services.placeholderTag : undefined}
                ctaLabel={services.enquireRowCta}
                ctaHref={whatsappUrl}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
