import type { SiteDictionary } from "./types";

export const enDictionary: SiteDictionary = {
  meta: {
    title: "Rehabify Physiotherapy Clinic — Makronia, Sagar",
    description:
      "Physiotherapy clinic in Makronia, Sagar, Madhya Pradesh. Learn about Rehabify Physiotherapy Clinic and enquire directly via WhatsApp or phone.",
    siteName: "Rehabify Physiotherapy Clinic",
  },
  stagingBanner: {
    label: "Staging Preview",
    message:
      "Clinic details, services, credentials, hours, and photographs are awaiting client confirmation before live launch.",
  },
  accessibility: {
    skipToContent: "Skip to main content",
    primaryNavLabel: "Primary navigation",
    mobileNavLabel: "Mobile navigation",
    openMenuLabel: "Open navigation menu",
    closeMenuLabel: "Close navigation menu",
    languageSwitcherLabel: "Language selection",
    switchToEnglish: "Switch to English",
    switchToHindi: "Switch to Hindi",
    homeLinkLabel: "Rehabify Physiotherapy Clinic homepage",
  },
  nav: {
    items: [
      { id: "approach", href: "#approach", label: "Our Approach" },
      { id: "care-areas", href: "#care-areas", label: "Care Areas" },
      { id: "about", href: "#about", label: "About" },
      { id: "visit", href: "#visit", label: "Visit Us" },
    ],
    primaryCta: "WhatsApp Enquiry",
    callCta: "Call Clinic",
  },
  hero: {
    eyebrow: "Physiotherapy · Movement · Rehabilitation",
    headline: "Movement is where life begins again.",
    subheadline:
      "Calm, attentive physiotherapy care in Makronia, Sagar—starting with listening to your concerns and discussing practical next steps.",
    locationContext: "Makronia, Sagar, Madhya Pradesh",
    primaryCta: "Enquire on WhatsApp",
    secondaryCta: "Explore Care Areas",
    bookingNote:
      "Sending a WhatsApp enquiry does not confirm an appointment until the clinic confirms availability.",
    visualCaption: "Illustrative abstract movement study — not a diagnostic scan.",
    visualAlt: "Abstract layered botanical and human posture contour lines representing balanced movement",
  },
  approach: {
    eyebrow: "Our Approach",
    heading: "Care starts with listening and understanding your goals.",
    intro:
      "Every person arrives with a different daily routine, comfort level, and question. Our goal is to keep the conversation clear, respectful, and unhurried.",
    pillars: [
      {
        number: "01",
        title: "Listen carefully",
        description:
          "Share your questions, day-to-day movement challenges, and what you hope to discuss during a clinic visit.",
      },
      {
        number: "02",
        title: "Understand your needs",
        description:
          "Discuss your situation in plain English or Hindi so you feel informed before deciding on next steps.",
      },
      {
        number: "03",
        title: "Discuss appropriate next steps",
        description:
          "Review options directly with the physiotherapist and confirm suitable visit timings with the clinic.",
      },
    ],
  },
  services: {
    eyebrow: "Care Areas",
    heading: "Confirmed services will be listed here after practitioner review.",
    intro:
      "To avoid publishing unverified clinical claims, Rehabify's exact list of physiotherapy services is currently being finalized with Dr. Kritika Yadav.",
    pendingNoticeTitle: "Services list pending clinic confirmation",
    pendingNoticeBody:
      "Please message or call the clinic directly to confirm whether Rehabify can support your specific physiotherapy requirement.",
    placeholderTag: "Pending confirmation",
    enquireRowCta: "Enquire on WhatsApp",
    placeholders: [
      {
        id: "slot-1",
        title: "Service Category 01 — Pending Practitioner Confirmation",
        description:
          "Plain-language description to be added once the clinic confirms the exact service scope.",
        enquiryNote: "Contact the clinic directly to check availability.",
      },
      {
        id: "slot-2",
        title: "Service Category 02 — Pending Practitioner Confirmation",
        description:
          "Plain-language description to be added once the clinic confirms the exact service scope.",
        enquiryNote: "Contact the clinic directly to check availability.",
      },
      {
        id: "slot-3",
        title: "Service Category 03 — Pending Practitioner Confirmation",
        description:
          "Plain-language description to be added once the clinic confirms the exact service scope.",
        enquiryNote: "Contact the clinic directly to check availability.",
      },
    ],
  },
  journey: {
    eyebrow: "Enquiry Process",
    heading: "A simple path to reach the clinic.",
    intro:
      "Reaching out takes a single message or phone call—no long forms and no medical records needed online.",
    confirmationNote:
      "Appointments and timings are confirmed directly by the clinic; this website does not provide online diagnosis or automated booking confirmation.",
    steps: [
      {
        number: "01",
        title: "Reach out",
        description:
          "Start a WhatsApp enquiry or call the clinic using the verified numbers listed on this page.",
      },
      {
        number: "02",
        title: "Discuss needs & availability",
        description:
          "Confirm whether the clinic supports your concern and ask about available days and timings.",
      },
      {
        number: "03",
        title: "Arrange your visit",
        description:
          "Once the clinic confirms your timing, use the directions link to visit Rehabify in Makronia, Sagar.",
      },
    ],
  },
  practitioner: {
    eyebrow: "Practitioner",
    heading: "Meet the physiotherapist",
    roleFallback: "Physiotherapist — Credentials pending verification",
    credentialsPendingLabel: "Qualifications & Experience",
    credentialsPendingBody:
      "Approved degrees, registration details (if publicly displayed), and biography will appear here once verified by Dr. Kritika Yadav.",
    bioPendingTitle: "Practitioner biography pending approval",
    bioPendingBody:
      "We never publish invented qualifications, years of experience, or unapproved clinical biographies. This space is reserved for Dr. Kritika's own approved introduction.",
    portraitPlaceholderTitle: "Practitioner portrait placeholder",
    portraitPlaceholderNote:
      "Reserved for an approved real photograph of Dr. Kritika Yadav (PT).",
  },
  location: {
    eyebrow: "Visit Us",
    heading: "Clinic location & direct contact",
    intro:
      "Located in Makronia, Sagar. Call or message ahead to confirm current clinic timings before visiting.",
    addressLabel: "Clinic Address",
    callLabel: "Call Clinic",
    whatsappLabel: "WhatsApp Enquiry",
    hoursLabel: "Opening Hours",
    hoursPending: "Opening days and timings are pending confirmation—please call or message on WhatsApp before visiting.",
    directionsCta: "Open Directions",
    directionsPendingNote: "Exact Google Maps place pin is pending client verification.",
    callCta: "Call Now",
    whatsappCta: "Message on WhatsApp",
    clinicPhotoPlaceholderTitle: "Clinic premises photograph placeholder",
    clinicPhotoPlaceholderNote:
      "Reserved for approved real exterior and interior photos of Rehabify Physiotherapy Clinic.",
  },
  finalCta: {
    eyebrow: "Start a Conversation",
    heading: "Have a question about physiotherapy care in Makronia?",
    body: "Reach out to Rehabify Physiotherapy Clinic on WhatsApp or by phone to ask about services and clinic availability.",
    whatsappCta: "Enquire on WhatsApp",
    callCta: "Call the Clinic",
    note: "Please do not share sensitive medical records online; confirm details directly with the clinic.",
  },
  footer: {
    summary:
      "Rehabify Physiotherapy Clinic in Makronia, Sagar, Madhya Pradesh. Bilingual English and Hindi patient information and direct clinic contact.",
    navigationHeading: "Explore",
    contactHeading: "Direct Contact",
    socialHeading: "Connect",
    instagramLabel: "Instagram",
    disclaimerHeading: "General Information Notice",
    disclaimerBody:
      "Content on this website is for general clinic information only and does not constitute medical advice, diagnosis, or a guarantee of clinical outcomes. Always consult a qualified healthcare professional regarding any health concern.",
    copyrightSuffix: "All rights reserved.",
  },
  notFound: {
    eyebrow: "404 · Page Not Found",
    heading: "We could not find that page.",
    body: "The link may be outdated or mistyped. Return to the Rehabify homepage to view clinic contact details and information.",
    homeCta: "Return to English Homepage",
    altLocaleCta: "हिंदी होमपेज देखें",
  },
  errorPage: {
    eyebrow: "Unexpected Error",
    heading: "Something went wrong while loading this page.",
    body: "Please try reloading the page, or return to the homepage to reach the clinic directly.",
    retryCta: "Try Again",
    homeCta: "Return Home",
  },
  stage3Notice: {
    eyebrow: "Stage 3 · Foundation Shell",
    heading: "Bilingual architecture, central clinic config, and navigation shell are active.",
    body: "This Stage 3 checkpoint verifies locale routing (/ and /hi), language switching, sticky header, mobile drawer, centralized WhatsApp/phone/directions wiring, and typography before full Stage 4 section assembly.",
    anchorsHeading: "Planned Page Sections (Stage 4)",
  },
};
