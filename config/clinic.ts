import type { Locale } from "./site";

export type VerificationStatus = "verified" | "pending_verification" | "omitted";

export interface VerifiedField<T> {
  value: T;
  status: VerificationStatus;
  note?: string;
}

export interface ClinicConfig {
  brandName: VerifiedField<{ en: string; hi: string }>;
  shortName: string;
  practitioner: {
    displayName: VerifiedField<{ en: string; hi: string }>;
    credentials: VerifiedField<{ en: string; hi: string } | null>;
    registrationNumber: VerifiedField<string | null>;
    experience: VerifiedField<string | null>;
    bioApproved: boolean;
    portraitApproved: boolean;
  };
  address: VerifiedField<{
    en: string;
    hi: string;
    locality: string;
    city: string;
    state: string;
    postalCode: string;
    countryCode: "IN";
  }>;
  contact: {
    /**
     * Separate call and WhatsApp entries per Master Bible Section 1.1:
     * never assume both numbers serve the same role.
     */
    callPhone: VerifiedField<{
      display: string;
      e164: string;
    }>;
    whatsapp: VerifiedField<{
      display: string;
      /** Digits only with country code, no +, spaces, or punctuation */
      waDigits: string;
    }>;
    email: VerifiedField<string | null>;
    googleMaps: VerifiedField<{
      url: string;
      exactPinConfirmed: boolean;
    }>;
    instagram: VerifiedField<{
      handle: string;
      url: string;
    }>;
  };
  hours: VerifiedField<ReadonlyArray<{ day: string; opens: string; closes: string }> | null>;
  appointmentPolicy: VerifiedField<string | null>;
  confirmedServices: ReadonlyArray<{
    id: string;
    enTitle: string;
    hiTitle: string;
  }>;
  clinicPhotosApproved: boolean;
  logoApproved: boolean;
}

/**
 * Single source of truth for all Rehabify Physiotherapy Clinic details.
 * Never hardcode phone numbers, WhatsApp links, addresses, or social URLs
 * inside UI components.
 */
export const clinicConfig: ClinicConfig = {
  brandName: {
    value: {
      en: "Rehabify Physiotherapy Clinic",
      hi: "रिहैबिफाई फिजियोथेरेपी क्लिनिक",
    },
    status: "pending_verification",
    note: "Captured from Google Business Profile screenshot; confirm spelling and Hindi transliteration with client.",
  },
  shortName: "Rehabify",
  practitioner: {
    displayName: {
      value: {
        en: "Dr. Kritika Yadav (PT)",
        hi: "डॉ. कृतिका यादव (PT)",
      },
      status: "pending_verification",
      note: "Confirm preferred public name and credential format.",
    },
    credentials: {
      value: null,
      status: "omitted",
      note: "Do not display degrees or specialisations until verified by Dr. Kritika.",
    },
    registrationNumber: {
      value: null,
      status: "omitted",
    },
    experience: {
      value: null,
      status: "omitted",
    },
    bioApproved: false,
    portraitApproved: false,
  },
  address: {
    value: {
      en: "Makronia–Banda Road, Gayatri Nagar Road, near Panchwati Hotel, Makroniya, Sagar, Madhya Pradesh 470004",
      hi: "मकरोनिया–बंडा रोड, गायत्री नगर रोड, पंचवटी होटल के पास, मकरोनिया, सागर, मध्य प्रदेश 470004",
      locality: "Makronia",
      city: "Sagar",
      state: "Madhya Pradesh",
      postalCode: "470004",
      countryCode: "IN",
    },
    status: "pending_verification",
    note: "Captured from GBP screenshot; confirm exact address and map pin before launch.",
  },
  contact: {
    callPhone: {
      value: {
        display: "083494 17125",
        e164: "+918349417125",
      },
      status: "pending_verification",
      note: "Call-test and confirm with clinic before production launch.",
    },
    whatsapp: {
      value: {
        display: "+91 96623 22962",
        waDigits: "919662322962",
      },
      status: "pending_verification",
      note: "Confirm ownership and enquiry availability before production launch.",
    },
    email: {
      value: null,
      status: "omitted",
      note: "Only add if clinic supplies a verified email address.",
    },
    googleMaps: {
      value: {
        url: "https://www.google.com/maps/search/?api=1&query=Rehabify+Physiotherapy+Clinic+Makronia+Banda+Road+near+Panchwati+Hotel+Sagar+Madhya+Pradesh+470004",
        exactPinConfirmed: false,
      },
      status: "pending_verification",
      note: "Replace with exact verified Google Maps Place URL once confirmed by client.",
    },
    instagram: {
      value: {
        handle: "@that_exercise_doctor",
        url: "https://www.instagram.com/that_exercise_doctor/",
      },
      status: "pending_verification",
      note: "Confirm current official Instagram URL.",
    },
  },
  hours: {
    value: null,
    status: "omitted",
    note: "Opening days and hours must be confirmed by clinic before display.",
  },
  appointmentPolicy: {
    value: null,
    status: "omitted",
    note: "Confirm prior booking vs walk-in policy before display.",
  },
  confirmedServices: [],
  clinicPhotosApproved: false,
  logoApproved: false,
};

const WHATSAPP_PREFILL_MESSAGES: Record<Locale, string> = {
  en: "Hello Rehabify Physiotherapy Clinic, I would like to enquire about physiotherapy services and appointment availability.",
  hi: "नमस्ते रिहैबिफाई फिजियोथेरेपी क्लिनिक, मैं फिजियोथेरेपी सेवाओं और अपॉइंटमेंट की उपलब्धता के बारे में जानकारी लेना चाहता/चाहती हूँ।",
};

/**
 * Builds a valid WhatsApp enquiry link per Master Bible Section 7.4:
 * https://wa.me/<countrycode><number>?text=<encoded-message>
 * Strips any accidental +, spaces, or punctuation from the number.
 */
export function buildWhatsAppUrl(locale: Locale, customMessage?: string): string {
  const digits = clinicConfig.contact.whatsapp.value.waDigits.replace(/\D/g, "");
  const message = customMessage ?? WHATSAPP_PREFILL_MESSAGES[locale];
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a tel: URI from the centralized call number.
 */
export function buildPhoneUrl(): string {
  const cleaned = clinicConfig.contact.callPhone.value.e164.replace(/[^\d+]/g, "");
  return `tel:${cleaned}`;
}

export function getDirectionsUrl(): string {
  return clinicConfig.contact.googleMaps.value.url;
}

export function getInstagramUrl(): string {
  return clinicConfig.contact.instagram.value.url;
}
