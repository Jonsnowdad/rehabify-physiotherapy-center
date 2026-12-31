import { clinicConfig, type ClinicConfig } from "@/config/clinic";
import { getLocalePath, siteConfig, type Locale } from "@/config/site";

export interface MedicalClinicJsonLd {
  "@context": "https://schema.org";
  "@type": "MedicalClinic";
  name: string;
  url: string;
  inLanguage: Locale;
  areaServed: {
    "@type": "AdministrativeArea";
    name: string;
  };
  address?: {
    "@type": "PostalAddress";
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  telephone?: string;
  sameAs?: string[];
  openingHoursSpecification?: Array<{
    "@type": "OpeningHoursSpecification";
    dayOfWeek: string;
    opens: string;
    closes: string;
  }>;
  availableService?: Array<{
    "@type": "MedicalTherapy";
    name: string;
  }>;
  employee?: {
    "@type": "Person";
    name: string;
    jobTitle: string;
  };
}

/**
 * Builds Schema.org MedicalClinic JSON-LD strictly from verified facts
 * per Master Bible Section 8.2:
 * - Never includes aggregateRating or review markup.
 * - Omits telephone, streetAddress, openingHoursSpecification, availableService,
 *   sameAs, and practitioner Person details unless explicitly marked verified.
 */
export function buildClinicJsonLd(
  locale: Locale,
  config: ClinicConfig = clinicConfig,
  baseUrl: string = siteConfig.baseUrl
): MedicalClinicJsonLd {
  const normalizedBase = baseUrl.replace(/\/$/, "");
  const pageUrl = `${normalizedBase}${getLocalePath(locale)}`;

  const schema: MedicalClinicJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: config.brandName.value[locale],
    url: pageUrl,
    inLanguage: locale,
    areaServed: {
      "@type": "AdministrativeArea",
      name: `${config.address.value.locality}, ${config.address.value.city}, ${config.address.value.state}, India`,
    },
  };

  if (config.address.status === "verified") {
    schema.address = {
      "@type": "PostalAddress",
      streetAddress: config.address.value[locale],
      addressLocality: config.address.value.city,
      addressRegion: config.address.value.state,
      postalCode: config.address.value.postalCode,
      addressCountry: config.address.value.countryCode,
    };
  }

  if (config.contact.callPhone.status === "verified") {
    schema.telephone = config.contact.callPhone.value.e164;
  }

  if (config.contact.instagram.status === "verified") {
    schema.sameAs = [config.contact.instagram.value.url];
  }

  if (config.hours.status === "verified" && config.hours.value) {
    schema.openingHoursSpecification = config.hours.value.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: slot.day,
      opens: slot.opens,
      closes: slot.closes,
    }));
  }

  if (config.confirmedServices.length > 0) {
    schema.availableService = config.confirmedServices.map((service) => ({
      "@type": "MedicalTherapy",
      name: locale === "hi" ? service.hiTitle : service.enTitle,
    }));
  }

  if (
    config.practitioner.displayName.status === "verified" &&
    config.practitioner.bioApproved
  ) {
    schema.employee = {
      "@type": "Person",
      name: config.practitioner.displayName.value[locale],
      jobTitle: locale === "hi" ? "फिजियोथेरेपिस्ट" : "Physiotherapist",
    };
  }

  return schema;
}
