import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  buildPhoneUrl,
  buildWhatsAppUrl,
  clinicConfig,
  getDirectionsUrl,
  getInstagramUrl,
} from "@/config/clinic";
import { getLocalePath, type Locale } from "@/config/site";
import type { SiteDictionary } from "@/content";
import { BrandMark } from "@/components/ui/BrandMark";

interface FooterProps {
  locale: Locale;
  dictionary: SiteDictionary;
}

const COPYRIGHT_YEAR = 2026;

export function Footer({ locale, dictionary }: FooterProps) {
  const brandName = clinicConfig.brandName.value[locale];
  const address = clinicConfig.address.value[locale];
  const whatsappUrl = buildWhatsAppUrl(locale);
  const phoneUrl = buildPhoneUrl();
  const directionsUrl = getDirectionsUrl();
  const instagramUrl = getInstagramUrl();

  return (
    <footer className="surface-dark bg-deep-forest text-ivory">
      <div className="site-container py-14 sm:py-16">
        <div className="grid gap-10 border-b border-sage/20 pb-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a
              href={getLocalePath(locale)}
              className="inline-flex min-h-[44px] items-center no-underline"
            >
              <BrandMark tone="dark" />
              <span className="sr-only"> — {dictionary.accessibility.homeLinkLabel}</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-sage">
              {dictionary.footer.summary}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
              {dictionary.footer.navigationHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {dictionary.nav.items.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-[36px] items-center text-ivory/90 transition-colors hover:text-paper hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
              {dictionary.footer.contactHeading}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ivory/90">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-paper hover:underline"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                  <span>
                    {dictionary.location.whatsappLabel}:{" "}
                    {clinicConfig.contact.whatsapp.value.display}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={phoneUrl}
                  className="inline-flex items-center gap-2 hover:text-paper hover:underline"
                >
                  <Phone className="h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                  <span>
                    {dictionary.location.callLabel}:{" "}
                    {clinicConfig.contact.callPhone.value.display}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 hover:text-paper hover:underline"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                  <span>{address}</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
              {dictionary.footer.socialHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-ivory/90 hover:text-paper hover:underline"
                >
                  <span>
                    {dictionary.footer.instagramLabel} (
                    {clinicConfig.contact.instagram.value.handle})
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-sage" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 grid gap-6 text-xs leading-relaxed text-sage lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-semibold text-ivory/90">
              {dictionary.footer.disclaimerHeading}
            </p>
            <p className="mt-1.5">{dictionary.footer.disclaimerBody}</p>
          </div>
          <div className="flex flex-col justify-end lg:col-span-4 lg:items-end lg:text-right">
            <p>
              © {COPYRIGHT_YEAR} {brandName}. {dictionary.footer.copyrightSuffix}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
