import { describe, expect, it } from "vitest";
import {
  buildPhoneUrl,
  buildWhatsAppUrl,
  clinicConfig,
  getDirectionsUrl,
  getInstagramUrl,
} from "@/config/clinic";
import {
  getLocalePath,
  isSupportedLocale,
  resolveSiteBaseUrl,
} from "@/config/site";

describe("clinicConfig & contact URL builders", () => {
  it("builds valid WhatsApp URLs with digits-only path and locale-specific encoded messages", () => {
    const enUrl = buildWhatsAppUrl("en");
    const hiUrl = buildWhatsAppUrl("hi");

    expect(enUrl).toMatch(/^https:\/\/wa\.me\/\d+\?text=.+$/);
    expect(hiUrl).toMatch(/^https:\/\/wa\.me\/\d+\?text=.+$/);
    expect(enUrl).toContain("https://wa.me/919662322962?text=");
    expect(hiUrl).toContain("https://wa.me/919662322962?text=");
    expect(enUrl).not.toBe(hiUrl);
    expect(decodeURIComponent(hiUrl.split("?text=")[1] ?? "")).toContain(
      "रिहैबिफाई"
    );
  });

  it("keeps call phone and WhatsApp numbers separate per Section 1.1", () => {
    const telUrl = buildPhoneUrl();
    expect(telUrl).toBe("tel:+918349417125");
    expect(clinicConfig.contact.callPhone.value.e164).not.toContain(
      clinicConfig.contact.whatsapp.value.waDigits
    );
  });

  it("provides valid external directions and Instagram URLs", () => {
    expect(getDirectionsUrl()).toMatch(/^https:\/\/www\.google\.com\/maps\//);
    expect(getInstagramUrl()).toBe(
      "https://www.instagram.com/that_exercise_doctor/"
    );
  });

  it("does not fabricate unconfirmed clinical facts in staging", () => {
    expect(clinicConfig.hours.value).toBeNull();
    expect(clinicConfig.practitioner.credentials.value).toBeNull();
    expect(clinicConfig.confirmedServices).toHaveLength(0);
    expect(clinicConfig.practitioner.bioApproved).toBe(false);
    expect(clinicConfig.practitioner.portraitApproved).toBe(false);
  });

  it("resolves canonical locale routes and preserves section hashes", () => {
    expect(getLocalePath("en")).toBe("/");
    expect(getLocalePath("hi")).toBe("/hi");
    expect(getLocalePath("en", "#visit")).toBe("/#visit");
    expect(getLocalePath("hi", "visit")).toBe("/hi#visit");
    expect(isSupportedLocale("en")).toBe(true);
    expect(isSupportedLocale("hi")).toBe(true);
    expect(isSupportedLocale("fr")).toBe(false);
  });

  it("resolves site base URL across explicit, Vercel production, Vercel preview, and local fallback", () => {
    expect(
      resolveSiteBaseUrl({
        NEXT_PUBLIC_SITE_URL: "https://rehabify.in/",
        VERCEL_PROJECT_PRODUCTION_URL: "rehabify.vercel.app",
      })
    ).toBe("https://rehabify.in");
    expect(
      resolveSiteBaseUrl({
        VERCEL_PROJECT_PRODUCTION_URL: "rehabify.vercel.app",
        VERCEL_URL: "rehabify-git-preview.vercel.app",
      })
    ).toBe("https://rehabify.vercel.app");
    expect(
      resolveSiteBaseUrl({ VERCEL_URL: "rehabify-git-preview.vercel.app" })
    ).toBe("https://rehabify-git-preview.vercel.app");
    expect(resolveSiteBaseUrl({})).toBe("http://localhost:3006");
  });
});
