import { describe, expect, it } from "vitest";
import { enDictionary } from "@/content/en";
import { hiDictionary } from "@/content/hi";

function collectLeafPaths(obj: unknown, prefix = ""): Record<string, string> {
  const result: Record<string, string> = {};
  if (typeof obj === "string") {
    result[prefix] = obj;
    return result;
  }
  if (Array.isArray(obj)) {
    obj.forEach((item, index) => {
      Object.assign(result, collectLeafPaths(item, `${prefix}[${index}]`));
    });
    return result;
  }
  if (obj && typeof obj === "object") {
    for (const [key, value] of Object.entries(obj)) {
      const nextPrefix = prefix ? `${prefix}.${key}` : key;
      Object.assign(result, collectLeafPaths(value, nextPrefix));
    }
  }
  return result;
}

describe("Bilingual dictionary parity (EN <-> HI)", () => {
  it("has identical key structure and non-empty strings in English and Hindi", () => {
    const enLeaves = collectLeafPaths(enDictionary);
    const hiLeaves = collectLeafPaths(hiDictionary);

    const enKeys = Object.keys(enLeaves).sort();
    const hiKeys = Object.keys(hiLeaves).sort();

    expect(hiKeys).toEqual(enKeys);

    for (const key of enKeys) {
      expect(enLeaves[key]?.trim().length, `EN key ${key} empty`).toBeGreaterThan(0);
      expect(hiLeaves[key]?.trim().length, `HI key ${key} empty`).toBeGreaterThan(0);
    }
  });

  it("keeps identical anchor hrefs across English and Hindi navigation", () => {
    expect(hiDictionary.nav.items.map((item) => item.href)).toEqual(
      enDictionary.nav.items.map((item) => item.href)
    );
  });

  it("uses Devanagari script in Hindi headings and CTAs", () => {
    const devanagariRegex = /[\u0900-\u097F]/;
    expect(hiDictionary.hero.headline).toMatch(devanagariRegex);
    expect(hiDictionary.nav.primaryCta).toMatch(devanagariRegex);
    expect(hiDictionary.footer.disclaimerBody).toMatch(devanagariRegex);
  });
});
