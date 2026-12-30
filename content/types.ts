export interface NavItem {
  id: string;
  href: string;
  label: string;
}

export interface SiteDictionary {
  meta: {
    title: string;
    description: string;
    siteName: string;
  };
  stagingBanner: {
    label: string;
    message: string;
  };
  accessibility: {
    skipToContent: string;
    primaryNavLabel: string;
    mobileNavLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    languageSwitcherLabel: string;
    switchToEnglish: string;
    switchToHindi: string;
    homeLinkLabel: string;
  };
  nav: {
    items: readonly NavItem[];
    primaryCta: string;
    callCta: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    locationContext: string;
    primaryCta: string;
    secondaryCta: string;
    bookingNote: string;
    visualCaption: string;
    visualAlt: string;
  };
  approach: {
    eyebrow: string;
    heading: string;
    intro: string;
    pillars: readonly {
      number: string;
      title: string;
      description: string;
    }[];
  };
  services: {
    eyebrow: string;
    heading: string;
    intro: string;
    pendingNoticeTitle: string;
    pendingNoticeBody: string;
    placeholderTag: string;
    enquireRowCta: string;
    placeholders: readonly {
      id: string;
      title: string;
      description: string;
      enquiryNote: string;
    }[];
  };
  journey: {
    eyebrow: string;
    heading: string;
    intro: string;
    confirmationNote: string;
    steps: readonly {
      number: string;
      title: string;
      description: string;
    }[];
  };
  practitioner: {
    eyebrow: string;
    heading: string;
    roleFallback: string;
    credentialsPendingLabel: string;
    credentialsPendingBody: string;
    bioPendingTitle: string;
    bioPendingBody: string;
    portraitPlaceholderTitle: string;
    portraitPlaceholderNote: string;
  };
  location: {
    eyebrow: string;
    heading: string;
    intro: string;
    addressLabel: string;
    callLabel: string;
    whatsappLabel: string;
    hoursLabel: string;
    hoursPending: string;
    directionsCta: string;
    directionsPendingNote: string;
    callCta: string;
    whatsappCta: string;
    clinicPhotoPlaceholderTitle: string;
    clinicPhotoPlaceholderNote: string;
  };
  finalCta: {
    eyebrow: string;
    heading: string;
    body: string;
    whatsappCta: string;
    callCta: string;
    note: string;
  };
  footer: {
    summary: string;
    navigationHeading: string;
    contactHeading: string;
    socialHeading: string;
    instagramLabel: string;
    disclaimerHeading: string;
    disclaimerBody: string;
    copyrightSuffix: string;
  };
  notFound: {
    eyebrow: string;
    heading: string;
    body: string;
    homeCta: string;
    altLocaleCta: string;
  };
  errorPage: {
    eyebrow: string;
    heading: string;
    body: string;
    retryCta: string;
    homeCta: string;
  };
  stage3Notice: {
    eyebrow: string;
    heading: string;
    body: string;
    anchorsHeading: string;
  };
}
