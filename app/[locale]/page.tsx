import { ArrowRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { notFound } from "next/navigation";
import {
  buildPhoneUrl,
  buildWhatsAppUrl,
  clinicConfig,
  getDirectionsUrl,
} from "@/config/clinic";
import { isSupportedLocale } from "@/config/site";
import { getDictionary } from "@/content";
import { Button } from "@/components/ui/Button";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";
import { SectionLabel } from "@/components/ui/SectionLabel";

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);
  const whatsappUrl = buildWhatsAppUrl(locale);
  const phoneUrl = buildPhoneUrl();
  const directionsUrl = getDirectionsUrl();

  return (
    <div id="top">
      {/* Stage 3 App Shell Checkpoint — Full 9 sections assembled in Stage 4 */}
      <section className="border-b border-border py-14 sm:py-20 lg:py-24">
        <div className="site-container grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel>{dictionary.hero.eyebrow}</SectionLabel>
            <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-forest sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {dictionary.hero.headline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/85 sm:text-lg">
              {dictionary.hero.subheadline}
            </p>
            <p className="mt-3 text-sm font-medium text-muted">
              {dictionary.hero.locationContext}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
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
              <Button href={phoneUrl} variant="secondary" size="lg">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>
                  {dictionary.nav.callCta}: {clinicConfig.contact.callPhone.value.display}
                </span>
              </Button>
            </div>
            <p className="mt-4 max-w-lg text-xs leading-relaxed text-muted">
              {dictionary.hero.bookingNote}
            </p>
          </div>

          <div className="lg:col-span-5">
            <PlaceholderFrame
              title={dictionary.stage3Notice.eyebrow}
              note={dictionary.stage3Notice.body}
              aspectClass="aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* Stage 3 Anchor Verification Band (replaced with full editorial sections in Stage 4) */}
      <section className="py-12 sm:py-16">
        <div className="site-container">
          <SectionLabel>{dictionary.stage3Notice.anchorsHeading}</SectionLabel>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <article
              id="approach"
              className="rounded-2xl border border-border bg-paper p-6"
            >
              <SectionLabel>{dictionary.approach.eyebrow}</SectionLabel>
              <h2 className="mt-2 text-xl font-semibold text-forest">
                {dictionary.approach.heading}
              </h2>
              <p className="mt-2 text-sm text-muted">{dictionary.approach.intro}</p>
            </article>

            <article
              id="care-areas"
              className="rounded-2xl border border-border bg-paper p-6"
            >
              <SectionLabel>{dictionary.services.eyebrow}</SectionLabel>
              <h2 className="mt-2 text-xl font-semibold text-forest">
                {dictionary.services.pendingNoticeTitle}
              </h2>
              <p className="mt-2 text-sm text-muted">
                {dictionary.services.pendingNoticeBody}
              </p>
            </article>

            <article
              id="about"
              className="rounded-2xl border border-border bg-paper p-6"
            >
              <SectionLabel>{dictionary.practitioner.eyebrow}</SectionLabel>
              <h2 className="mt-2 text-xl font-semibold text-forest">
                {clinicConfig.practitioner.displayName.value[locale]}
              </h2>
              <p className="mt-2 text-sm text-muted">
                {dictionary.practitioner.credentialsPendingBody}
              </p>
            </article>

            <article
              id="visit"
              className="rounded-2xl border border-border bg-paper p-6"
            >
              <SectionLabel>{dictionary.location.eyebrow}</SectionLabel>
              <h2 className="mt-2 text-xl font-semibold text-forest">
                {dictionary.location.heading}
              </h2>
              <p className="mt-2 text-sm text-muted">
                {clinicConfig.address.value[locale]}
              </p>
              <div className="mt-4">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-forest hover:underline"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>{dictionary.location.directionsCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
