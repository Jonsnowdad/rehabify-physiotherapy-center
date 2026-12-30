import { expect, test } from "@playwright/test";

const SECTION_IDS = [
  "top",
  "approach",
  "care-areas",
  "journey",
  "about",
  "visit",
  "enquire",
] as const;

test.describe("Stage 5 & Stage 6 — Functional, Bilingual, Motion & Responsive Matrix", () => {
  test("F-01, F-02, A-04: English homepage loads cleanly with single H1, zero console errors, and working logo link", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).toContainText(
      "Movement is where life begins again."
    );

    for (const id of SECTION_IDS) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }

    // F-02: Clicking header logo returns to "/"
    await page.goto("/#visit");
    await page.locator('header a[href="/"]').first().click();
    await expect(page).toHaveURL(/\/$/);

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("F-03: Every desktop header nav anchor scrolls to its section without sticky header overlapping the heading", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    const headerBox = await page.locator("header").boundingBox();
    expect(headerBox).not.toBeNull();
    const headerBottom = (headerBox?.y ?? 0) + (headerBox?.height ?? 72);

    const navTargets = [
      { href: "#approach", headingId: "approach-heading" },
      { href: "#care-areas", headingId: "care-areas-heading" },
      { href: "#about", headingId: "practitioner-heading" },
      { href: "#visit", headingId: "location-heading" },
    ];

    for (const target of navTargets) {
      await page.locator(`header nav a[href="${target.href}"]`).click();
      await expect(page).toHaveURL(new RegExp(`${target.href}$`));
      // Wait briefly for smooth scroll to settle
      await page.waitForTimeout(350);
      const headingBox = await page.locator(`#${target.headingId}`).boundingBox();
      expect(headingBox).not.toBeNull();
      expect(headingBox!.y).toBeGreaterThanOrEqual(headerBottom - 4);
    }
  });

  test("F-04, F-05, A-10: Mobile menu opens opaque full-viewport drawer, locks scroll, and closes via Escape, close button, and nav click", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    const openButton = page.getByRole("button", {
      name: "Open navigation menu",
    });
    await openButton.click();

    const dialog = page.getByRole("dialog", { name: "Mobile navigation" });
    await expect(dialog).toBeVisible();
    const dialogBox = await dialog.boundingBox();
    expect(dialogBox?.width).toBeGreaterThanOrEqual(370);
    expect(dialogBox?.height).toBeGreaterThanOrEqual(800);

    const lockedOverflow = await page.evaluate(
      () => document.body.style.overflow
    );
    expect(lockedOverflow).toBe("hidden");

    // Close via Escape
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    const restoredOverflow = await page.evaluate(
      () => document.body.style.overflow
    );
    expect(restoredOverflow).toBe("");

    // Re-open and close via close button
    await openButton.click();
    await expect(dialog).toBeVisible();
    await page.getByRole("button", { name: "Close navigation menu" }).click();
    await expect(dialog).toBeHidden();

    // Re-open and close via anchor click
    await openButton.click();
    await dialog.locator('a[href="#visit"]').click();
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL(/#visit$/);
  });

  test("F-06, F-07, F-08, A-05: Language switcher toggles EN <-> HI while preserving mid-page section hash", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/#visit");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");

    await page.getByRole("link", { name: "Switch to Hindi" }).click();
    await page.waitForURL(/\/hi#visit$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "hi");
    await expect(page.locator("h1")).toContainText("सही गतिशीलता");

    // Switch back HI -> EN preserving #about
    await page.goto("/hi#about");
    await page.getByRole("link", { name: "अंग्रेजी में बदलें" }).click();
    await page.waitForURL(/\/#about$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });

  test("F-09, F-10, F-11, F-12, F-13: WhatsApp (EN & HI), Phone, Directions, Instagram, and Footer links are valid with zero dead controls", async ({
    page,
  }) => {
    // English route checks
    await page.goto("/");
    const enWaLinks = page.locator('a[href^="https://wa.me/"]');
    const enWaCount = await enWaLinks.count();
    expect(enWaCount).toBeGreaterThanOrEqual(5);

    for (let i = 0; i < enWaCount; i++) {
      const href = await enWaLinks.nth(i).getAttribute("href");
      expect(href).toMatch(/^https:\/\/wa\.me\/919662322962\?text=.+$/);
      expect(decodeURIComponent(href!)).toContain("Hello Rehabify");
      await expect(enWaLinks.nth(i)).toHaveAttribute("target", "_blank");
      await expect(enWaLinks.nth(i)).toHaveAttribute(
        "rel",
        /noopener/
      );
    }

    const phoneLinks = page.locator('a[href^="tel:"]');
    expect(await phoneLinks.count()).toBeGreaterThanOrEqual(4);
    expect(await phoneLinks.first().getAttribute("href")).toBe(
      "tel:+918349417125"
    );

    const mapsLinks = page.locator('a[href*="google.com/maps"]');
    expect(await mapsLinks.count()).toBeGreaterThanOrEqual(2);

    const instagramLink = page.locator(
      'a[href="https://www.instagram.com/that_exercise_doctor/"]'
    );
    await expect(instagramLink).toHaveCount(1);

    // Ensure no empty or dead "#" href links exist anywhere on the page
    const badLinks = await page.evaluate(() => {
      return Array.from(document.querySelectorAll("a"))
        .map((a) => a.getAttribute("href"))
        .filter((href) => !href || href.trim() === "" || href.trim() === "#");
    });
    expect(badLinks).toEqual([]);

    // Hindi WhatsApp prefill verification
    await page.goto("/hi");
    const hiWaHref = await page
      .locator('a[href^="https://wa.me/"]')
      .first()
      .getAttribute("href");
    expect(hiWaHref).toMatch(/^https:\/\/wa\.me\/919662322962\?text=.+$/);
    expect(decodeURIComponent(hiWaHref!)).toContain("नमस्ते रिहैबिफाई");
  });

  test("F-14, F-15, F-16: Direct reload on /hi, /en canonical redirect, and styled bilingual 404 recovery", async ({
    page,
  }) => {
    await page.goto("/hi#visit");
    await page.reload();
    await expect(page).toHaveURL(/\/hi#visit$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "hi");

    // /en canonical 308 redirect to /
    const enRedirect = await page.request.get("/en", { maxRedirects: 0 });
    expect(enRedirect.status()).toBe(308);
    expect(enRedirect.headers()["location"]).toMatch(/\/$/);

    // Branded 404 recovery on unknown route
    const notFoundResp = await page.goto("/does-not-exist");
    expect(notFoundResp?.status()).toBe(404);
    await expect(page.locator("h1")).toContainText(
      "We could not find that page."
    );
    await expect(page.locator('a[href="/"]')).toBeVisible();
    await expect(page.locator('a[href="/hi"]')).toBeVisible();
  });

  test("A-01 & A-08 (Gate 5): Reduced motion disables ambient motion, causes zero hydration errors, and keeps all sections visible at opacity 1", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    const heroVisual = page.locator("figure[data-motion-state]");
    await expect(heroVisual).toHaveAttribute("data-motion-state", "static");

    // Animated marquee track must be hidden via CSS under reduced motion
    await expect(page.locator(".rehabify-ticker-track")).toBeHidden();

    // Every major section and reveal container must be visible at opacity 1
    for (const id of SECTION_IDS) {
      const section = page.locator(`#${id}`);
      await section.scrollIntoViewIfNeeded();
      await expect(section).toBeVisible();
      const opacity = await section.evaluate(
        (el) => getComputedStyle(el).opacity
      );
      expect(Number(opacity)).toBe(1);
    }

    const hiddenReveals = await page.evaluate(() => {
      return Array.from(document.querySelectorAll(".rehabify-reveal")).filter(
        (el) => Number(getComputedStyle(el).opacity) < 1
      ).length;
    });
    expect(hiddenReveals).toBe(0);
    expect(consoleErrors).toEqual([]);
  });

  test("Responsive QA (Section 9 & 12.3): Zero horizontal overflow across 360px, 375px, 768px, 1024px, and 1440px in EN and HI", async ({
    page,
  }) => {
    const widths = [360, 375, 768, 1024, 1440];
    const routes = ["/", "/hi"];

    for (const route of routes) {
      for (const width of widths) {
        await page.setViewportSize({ width, height: 812 });
        await page.goto(route);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth
        );
        expect(
          overflow,
          `Horizontal overflow on ${route} at ${width}px`
        ).toBeLessThanOrEqual(0);
      }
    }
  });
});
