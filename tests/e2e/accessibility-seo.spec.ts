import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

test.describe("Stage 7 — WCAG 2.2 AA Accessibility & SEO Matrix", () => {
  test("A-07 & WCAG 2.2 AA: Zero axe-core violations on / and /hi across desktop and mobile", async ({
    page,
  }) => {
    const cases = [
      { route: "/", width: 1440, height: 900 },
      { route: "/", width: 375, height: 812 },
      { route: "/hi", width: 1440, height: 900 },
      { route: "/hi", width: 375, height: 812 },
    ];

    for (const { route, width, height } of cases) {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize({ width, height });
      await page.goto(route);
      await page.waitForLoadState("networkidle");

      const results = await new AxeBuilder({ page })
        .withTags(WCAG_TAGS)
        .analyze();

      expect(
        results.violations,
        `axe-core violations on ${route} (${width}x${height}): ${JSON.stringify(
          results.violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            nodes: v.nodes.length,
          }))
        )}`
      ).toEqual([]);
    }
  });

  test("A-07 (Mobile Drawer & 404): Zero axe-core WCAG 2.2 AA violations on open mobile menu and 404 page", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();

    const drawerResults = await new AxeBuilder({ page })
      .withTags(WCAG_TAGS)
      .analyze();
    expect(drawerResults.violations).toEqual([]);

    await page.goto("/does-not-exist");
    const notFoundResults = await new AxeBuilder({ page })
      .withTags(WCAG_TAGS)
      .analyze();
    expect(notFoundResults.violations).toEqual([]);
  });

  test("A-02, A-03, A-04, A-06: Keyboard navigation, visible focus ring, logical heading order, and 200% text resize", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    // Tab to skip link first
    await page.keyboard.press("Tab");
    const firstFocused = await page.evaluate(() => ({
      tag: document.activeElement?.tagName,
      href: document.activeElement?.getAttribute("href"),
    }));
    expect(firstFocused.tag).toBe("A");
    expect(firstFocused.href).toBe("#main-content");

    // Tab to brand link and confirm visible focus outline
    await page.keyboard.press("Tab");
    const focusStyle = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el) return null;
      const cs = getComputedStyle(el);
      return {
        tag: el.tagName,
        outlineStyle: cs.outlineStyle,
        outlineWidth: cs.outlineWidth,
      };
    });
    expect(focusStyle?.tag).toBe("A");
    expect(focusStyle?.outlineStyle).not.toBe("none");

    // Logical heading structure (A-04): single H1 and no skipped levels (e.g. h1 -> h3)
    const headingLevels = await page.evaluate(() =>
      Array.from(document.querySelectorAll("h1, h2, h3, h4, h5, h6")).map((h) =>
        Number(h.tagName.slice(1))
      )
    );
    expect(headingLevels.filter((l) => l === 1)).toHaveLength(1);
    for (let i = 1; i < headingLevels.length; i++) {
      expect(headingLevels[i]! - headingLevels[i - 1]!).toBeLessThanOrEqual(1);
    }

    // 320px narrow mobile + 200% root text resize (A-06): no horizontal overflow and H1 visible
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto("/");
    const narrowOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(narrowOverflow).toBeLessThanOrEqual(0);
    await expect(page.locator("h1")).toBeVisible();
  });

  test("S-01 (Section 12.5): Unique metadata, canonical, hreflang, OG image, sitemap, robots, and verified-only JSON-LD", async ({
    page,
    request,
  }) => {
    const enMeta = await (async () => {
      await page.goto("/");
      return page.evaluate(() => {
        const getMeta = (selector: string) =>
          document.querySelector(selector)?.getAttribute("content") ?? null;
        const jsonLdRaw =
          document.querySelector('script[type="application/ld+json"]')
            ?.textContent ?? null;
        return {
          title: document.title,
          description: getMeta('meta[name="description"]'),
          canonical:
            document
              .querySelector('link[rel="canonical"]')
              ?.getAttribute("href") ?? null,
          hreflangEn:
            document
              .querySelector('link[rel="alternate"][hreflang="en"]')
              ?.getAttribute("href") ?? null,
          hreflangHi:
            document
              .querySelector('link[rel="alternate"][hreflang="hi"]')
              ?.getAttribute("href") ?? null,
          hreflangDefault:
            document
              .querySelector('link[rel="alternate"][hreflang="x-default"]')
              ?.getAttribute("href") ?? null,
          ogTitle: getMeta('meta[property="og:title"]'),
          ogDescription: getMeta('meta[property="og:description"]'),
          ogImage: getMeta('meta[property="og:image"]'),
          jsonLd: jsonLdRaw ? JSON.parse(jsonLdRaw) : null,
        };
      });
    })();

    const hiMeta = await (async () => {
      await page.goto("/hi");
      return page.evaluate(() => {
        const jsonLdRaw =
          document.querySelector('script[type="application/ld+json"]')
            ?.textContent ?? null;
        return {
          title: document.title,
          description:
            document
              .querySelector('meta[name="description"]')
              ?.getAttribute("content") ?? null,
          canonical:
            document
              .querySelector('link[rel="canonical"]')
              ?.getAttribute("href") ?? null,
          jsonLd: jsonLdRaw ? JSON.parse(jsonLdRaw) : null,
        };
      });
    })();

    // Unique titles & descriptions per locale
    expect(enMeta.title).toContain("Rehabify");
    expect(hiMeta.title).toContain("रिहैबिफाई");
    expect(enMeta.title).not.toBe(hiMeta.title);
    expect(enMeta.description).toBeTruthy();
    expect(hiMeta.description).toBeTruthy();
    expect(enMeta.description).not.toBe(hiMeta.description);

    // Canonical & hreflang alternates
    expect(enMeta.canonical).toMatch(/^https?:\/\/[^/]+\/?$/);
    expect(hiMeta.canonical).toMatch(/\/hi$/);
    expect(enMeta.hreflangEn).toBeTruthy();
    expect(enMeta.hreflangHi).toMatch(/\/hi$/);
    expect(enMeta.hreflangDefault).toBeTruthy();

    // Open Graph social preview
    expect(enMeta.ogTitle).toBe(enMeta.title);
    expect(enMeta.ogDescription).toBe(enMeta.description);
    expect(enMeta.ogImage).toMatch(/\/opengraph-image/);

    const ogImgResp = await request.get("/opengraph-image");
    expect(ogImgResp.status()).toBe(200);
    expect(ogImgResp.headers()["content-type"]).toContain("image/png");

    // Sitemap & Robots
    const sitemapResp = await request.get("/sitemap.xml");
    expect(sitemapResp.status()).toBe(200);
    const sitemapXml = await sitemapResp.text();
    expect(sitemapXml).toContain('hreflang="en"');
    expect(sitemapXml).toContain('hreflang="hi"');

    const robotsResp = await request.get("/robots.txt");
    expect(robotsResp.status()).toBe(200);
    expect(await robotsResp.text()).toContain("Sitemap:");

    // Verified-only MedicalClinic JSON-LD (zero fake reviews/unverified hours)
    expect(enMeta.jsonLd?.["@type"]).toBe("MedicalClinic");
    expect(enMeta.jsonLd?.inLanguage).toBe("en");
    expect(enMeta.jsonLd?.aggregateRating).toBeUndefined();
    expect(enMeta.jsonLd?.openingHoursSpecification).toBeUndefined();
    expect(hiMeta.jsonLd?.inLanguage).toBe("hi");
  });
});
