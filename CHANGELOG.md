# Changelog

All notable milestone changes to the Rehabify Physiotherapy Clinic website are recorded here.

## [Unreleased]

### Local Development Configuration (2027-01-01)
- Updated default `dev` and `start` scripts and local fallback URL to port `3006` (`-p 3006`) to avoid port `3000` collisions.

### Stage 8 (Prep) — Vercel Deployment Configuration & Runbook (2026-12-31)
- Updated `config/site.ts` with `resolveSiteBaseUrl()` supporting automatic Vercel production (`VERCEL_PROJECT_PRODUCTION_URL`) and preview (`VERCEL_URL`) URL resolution plus unit test coverage.
- Added `vercel.json` (Next.js framework preset + baseline security headers) and `.env.example`.
- Added `docs/stage-8-deployment-runbook.md` covering Vercel staging setup, Dr. Kritika UAT checklist, Stage 9 production cutover, and Section 16.3 instant rollback procedure.

### Stage 7 — SEO, WCAG 2.2 AA Accessibility, Performance & CI (2026-12-31)
- Added verification-gated `MedicalClinic` JSON-LD (`lib/structured-data.ts`) and unit tests (`tests/unit/structured-data.test.ts`) ensuring zero unverified contact/hours/services/credentials or fake reviews are published.
- Added editorial 1200×630 Open Graph preview image (`app/opengraph-image.tsx`), Twitter Card metadata (`lib/metadata.ts`), and Rehabify brand SVG favicon (`app/icon.svg`, removing default starter `favicon.ico`).
- Added `@axe-core/playwright@4.14.1` and Stage 7 accessibility + SEO Playwright suite (`tests/e2e/accessibility-seo.spec.ts`).
- Fixed 3 real WCAG 2.2 AA violations surfaced by `axe-core`: `Approach` numeral color contrast (`3.5:1` → `12.6:1`), `Location` `<dl>` nesting semantics (WCAG 1.3.1), and Label-in-Name accessible naming on brand links and `LanguageSwitcher` (WCAG 2.5.3).
- Ran Lighthouse diagnostics (`docs/stage-7-audit-report.md`): Mobile Performance `98` (`0.9s` LCP, `0` CLS, `386–390 KiB`), Desktop Performance `100` (`0.3s` LCP, `0` CLS), Accessibility `100`, Best Practices `100`, and Production-mode SEO `100`.
- Added GitHub Actions CI workflow (`.github/workflows/ci.yml`) running lint, typecheck, unit tests, production build, and Playwright E2E/axe checks.

### Stage 5 & Stage 6 — Motion System & Functional E2E Integration (2026-12-30)
- Added `motion@15.0.3` and implemented hydration-safe reduced-motion architecture: `ReducedMotionProvider` (`<MotionConfig reducedMotion="user">`), restrained scroll `Reveal` wrapper, offscreen-pausing `HeroVisual` SVG animation, bilingual `MovementTicker` with CSS `motion-reduce` static fallback, staggered first-paint CSS Hero entrance, and tactile hover/press micro-interactions on `Button` and `ServiceRow`.
- Added `@playwright/test@1.66.1`, `playwright.config.ts`, `test:e2e` script, and full Stage 6 E2E suite (`tests/e2e/rehabify.spec.ts`) covering F-01–F-16, A-01/A-04/A-05/A-08/A-10, and responsive overflow checks across `360px`, `375px`, `768px`, `1024px`, and `1440px` in EN and HI.
- Fixed two defects caught by Playwright E2E: `23px` horizontal overflow at `1024px` from `HeroVisual` ambient glow (`contain: paint` + `overflow-x: clip`) and SSR/client hydration mismatch under `prefers-reduced-motion: reduce`.
- Verified `pnpm typecheck`, `pnpm lint`, `pnpm test` (8/8), `pnpm build` (all static), and `pnpm test:e2e` (8/8 passed in 6.6s).

### Stage 4 — Static Page Build & Browser QA (2026-12-30)
- Built all 9 editorial sections in Master Bible order without animation dependency: `Hero` (with lightweight original non-diagnostic `HeroMovementArt` SVG), `Approach`, `Services` (with `ServiceRow` and honest pending-confirmation notice), `PatientJourney` (Deep Forest contrast band), `Practitioner` (honest portrait/credentials/bio staging placeholders), `Location` (centralized contact ledger, pending hours notice, clinic photo placeholder), and `FinalCTA` flowing into `Footer`.
- Refactored locale routing from dynamic `app/[locale]` to explicit static `app/(en)` and `app/hi` routes sharing `LocaleShell`, `HomePageContent`, and `buildLocaleMetadata`, making `/` and `/hi` 100% static prerendered and ensuring all unmatched URLs (including single-segment `/does-not-exist`) render the styled bilingual `app/global-not-found.tsx` 404 page.
- Fixed mobile navigation drawer containing-block issue by mounting `MobileMenu` via React `createPortal(..., document.body)` with an opaque Warm Ivory surface and full-viewport backdrop.
- Refined `FinalCTA` pill buttons (`whitespace-nowrap`) to prevent awkward multi-line wrapping on desktop.
- Verified EN (`/`) and HI (`/hi`) at `1440×900` and `375×812` in a live browser: 0 console errors, 0 horizontal overflow, single `<h1>`, hash-preserving EN↔HI switching (`/hi#visit`), accessible mobile drawer open/Escape close, and branded 404 recovery.

### Stage 3 — Foundation & Content Architecture (2026-12-30)
- Scaffolded Next.js `16.5.3` App Router, React `19.3.1`, TypeScript `5.9.3` (strict + `noUncheckedIndexedAccess`), Tailwind CSS `4.3.3`, `lucide-react`, and `vitest`.
- Implemented canonical bilingual routing (`/` English, `/hi` Hindi, `/en` 308 redirect to `/`) via `proxy.ts` and `app/[locale]/`.
- Built centralized typed clinic configuration (`config/clinic.ts`) and URL builders (WhatsApp EN/HI, `tel:`, Google Maps, Instagram) with zero hardcoded contact details in components.
- Authored complete parallel English (`content/en.ts`) and Hindi (`content/hi.ts`) dictionaries with clearly marked staging placeholders and zero fabricated claims.
- Built WCAG-calibrated design tokens (`app/globals.css`), Manrope + Noto Sans Devanagari font loading, sticky `Header`, accessible `MobileMenu`, hash-preserving `LanguageSwitcher`, `StagingNotice`, `Footer`, error boundary, localized/global 404 pages, `sitemap.ts`, and staging-protected `robots.ts`.
- Added 8 unit tests covering contact URL builders, staging non-fabrication guards, and strict EN/HI dictionary parity.

### Stage 2 — UX & Visual Design System (2026-12-30)
- Added `docs/stage-2-design-system.md` covering sitemap, WCAG 2.2 AA calibrated color tokens (Muted tuned to `#525D55`), Manrope + Noto Sans Devanagari typography pairing, desktop/mobile wireframes, motion/reduced-motion storyboard, and staging asset/fallback register.

### Stage 0 — Repository Setup & Audit (2026-12-30)
- Created GitHub repository `Jonsnowdad/rehabify-physiotherapy-center`.
- Created working branch `feat/rehabify-website`.
- Added `docs/stage-0-audit.md` (environment baseline, risk register, implementation sequence).
- Added `docs/content-approval.md` (Stage 1 clinic fact verification & Section 14 asset register).
- Added `docs/release-checklist.md` (Section 18 Definition of Done, QA matrix, Appendix B sign-off).
