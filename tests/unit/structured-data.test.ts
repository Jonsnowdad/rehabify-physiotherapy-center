import { describe, expect, it } from "vitest";
import { clinicConfig, type ClinicConfig } from "@/config/clinic";
import { buildClinicJsonLd } from "@/lib/structured-data";

describe("buildClinicJsonLd (Master Bible Section 8.2)", () => {
  it("omits unverified contact, hours, services, practitioner, and review fields in staging", () => {
    const enJson = buildClinicJsonLd("en", clinicConfig, "https://rehabify.example");
    const hiJson = buildClinicJsonLd("hi", clinicConfig, "https://rehabify.example");

    expect(enJson["@context"]).toBe("https://schema.org");
    expect(enJson["@type"]).toBe("MedicalClinic");
    expect(enJson.url).toBe("https://rehabify.example/");
    expect(hiJson.url).toBe("https://rehabify.example/hi");
    expect(enJson.inLanguage).toBe("en");
    expect(hiJson.inLanguage).toBe("hi");

    // Must not publish unverified fields
    expect(enJson.telephone).toBeUndefined();
    expect(enJson.address).toBeUndefined();
    expect(enJson.sameAs).toBeUndefined();
    expect(enJson.openingHoursSpecification).toBeUndefined();
    expect(enJson.availableService).toBeUndefined();
    expect(enJson.employee).toBeUndefined();
    expect("aggregateRating" in enJson).toBe(false);
    expect("review" in enJson).toBe(false);
  });

  it("includes verified details once client approves them while never adding fake reviews", () => {
    const verifiedConfig: ClinicConfig = {
      ...clinicConfig,
      address: { ...clinicConfig.address, status: "verified" },
      contact: {
        ...clinicConfig.contact,
        callPhone: { ...clinicConfig.contact.callPhone, status: "verified" },
        instagram: { ...clinicConfig.contact.instagram, status: "verified" },
      },
      hours: {
        status: "verified",
        value: [{ day: "Monday", opens: "09:00", closes: "19:00" }],
      },
      confirmedServices: [
        {
          id: "ortho",
          enTitle: "Orthopaedic Physiotherapy",
          hiTitle: "ऑर्थोपेडिक फिजियोथेरेपी",
        },
      ],
      practitioner: {
        ...clinicConfig.practitioner,
        displayName: {
          ...clinicConfig.practitioner.displayName,
          status: "verified",
        },
        bioApproved: true,
      },
    };

    const json = buildClinicJsonLd("en", verifiedConfig, "https://rehabify.example");
    expect(json.telephone).toBe("+918349417125");
    expect(json.address?.postalCode).toBe("470004");
    expect(json.sameAs).toEqual([
      "https://www.instagram.com/that_exercise_doctor/",
    ]);
    expect(json.openingHoursSpecification).toHaveLength(1);
    expect(json.availableService?.[0]?.name).toBe("Orthopaedic Physiotherapy");
    expect(json.employee?.name).toBe("Dr. Kritika Yadav (PT)");
    expect("aggregateRating" in json).toBe(false);
  });
});
