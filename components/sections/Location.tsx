import {
  ArrowUpRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  buildPhoneUrl,
  buildWhatsAppUrl,
  clinicConfig,
  getDirectionsUrl,
} from "@/config/clinic";
import type { Locale } from "@/config/site";
import type { SiteDictionary } from "@/content";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";
import { SectionLabel } from "@/components/ui/SectionLabel";

interface LocationProps {
  locale: Locale;
  dictionary: SiteDictionary;
}

export function Location({ locale, dictionary }: LocationProps) {
  const { location } = dictionary;
  const address = clinicConfig.address.value[locale];
  const whatsappUrl = buildWhatsAppUrl(locale);
  const phoneUrl = buildPhoneUrl();
  const directionsUrl = getDirectionsUrl();
  const confirmedHours = clinicConfig.hours.value;

  return (
    <section
      id="visit"
      aria-labelledby="location-heading"
      className="border-b border-border bg-ivory py-16 sm:py-20 lg:py-28"
    >
      <div className="site-container">
        <Reveal>
          <div className="max-w-2xl">
            <SectionLabel>{location.eyebrow}</SectionLabel>
            <h2
              id="location-heading"
              className="mt-3.5 text-[1.75rem] font-semibold leading-[1.16] tracking-[-0.02em] text-forest sm:text-[2.25rem] lg:text-[2.625rem]"
            >
              {location.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-[1.0625rem]">
              {location.intro}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Structured clinic contact ledger */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-paper p-6 sm:p-8">
              <dl className="divide-y divide-border">
                <div className="pb-6">
                  <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    <MapPin className="h-4 w-4 text-clay" aria-hidden="true" />
                    <span>{location.addressLabel}</span>
                  </dt>
                  <dd className="mt-2.5 text-base font-medium leading-relaxed text-forest">
                    {address}
                  </dd>
                  {!clinicConfig.contact.googleMaps.value.exactPinConfirmed ? (
                    <p className="mt-1.5 text-xs text-muted">
                      {location.directionsPendingNote}
                    </p>
                  ) : null}
                </div>

                <div className="grid gap-6 py-6 sm:grid-cols-2">
                  <div>
                    <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      <MessageCircle className="h-4 w-4 text-clay" aria-hidden="true" />
                      <span>{location.whatsappLabel}</span>
                    </dt>
                    <dd className="mt-2">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center text-lg font-semibold text-forest hover:underline"
                      >
                        {clinicConfig.contact.whatsapp.value.display}
                      </a>
                    </dd>
                  </div>

                  <div>
                    <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      <Phone className="h-4 w-4 text-clay" aria-hidden="true" />
                      <span>{location.callLabel}</span>
                    </dt>
                    <dd className="mt-2">
                      <a
                        href={phoneUrl}
                        className="inline-flex min-h-[44px] items-center text-lg font-semibold text-forest hover:underline"
                      >
                        {clinicConfig.contact.callPhone.value.display}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="pt-6">
                  <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    <Clock className="h-4 w-4 text-clay" aria-hidden="true" />
                    <span>{location.hoursLabel}</span>
                  </dt>
                  <dd className="mt-2.5 text-sm leading-relaxed text-ink/85">
                    {confirmedHours ? (
                      <ul className="space-y-1">
                        {confirmedHours.map((slot) => (
                          <li key={slot.day}>
                            <span className="font-semibold text-forest">{slot.day}:</span>{" "}
                            {slot.opens} – {slot.closes}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      location.hoursPending
                    )}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:flex-wrap">
                <Button
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{location.whatsappCta}</span>
                </Button>
                <Button
                  href={phoneUrl}
                  variant="secondary"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{location.callCta}</span>
                </Button>
                <Button
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="md"
                  className="w-full sm:w-auto"
                >
                  <span>{location.directionsCta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </Reveal>

          {/* Clinic premises placeholder frame (zero unconsented stock imagery) */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <PlaceholderFrame
              title={location.clinicPhotoPlaceholderTitle}
              note={location.clinicPhotoPlaceholderNote}
              aspectClass="aspect-[4/3]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
