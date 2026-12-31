# Stage 7 — SEO, Accessibility & Performance Audit Report

**Project:** Rehabify Physiotherapy Clinic Website  
**Audit Date:** 2026-12-31  
**Environment:** Ubuntu 24.04, Node.js `v22.23.5`, Next.js `16.5.3` (Turbopack production build), Google Chrome headless (`lighthouse` + `@playwright/test@1.66.1` + `@axe-core/playwright@4.14.1`)

---

## 1. SEO & Structured Data Audit (Section 8 & 12.5)

| Check | Result | Evidence |
| :--- | :--- | :--- |
| Unique localized `<title>` & `<meta name="description">` | PASS | Verified on `/` (EN) and `/hi` (HI) in `tests/e2e/accessibility-seo.spec.ts` |
| Single `<h1>` per page | PASS | Verified on `/` and `/hi` (`h1` count = 1) |
| Canonical URL & `hreflang` alternates (`en`, `hi`, `x-default`) | PASS | Verified via `lib/metadata.ts` and Playwright SEO test |
| Open Graph & Twitter Card social preview | PASS | `app/opengraph-image.tsx` returns HTTP 200 `image/png` (`1200×630`) |
| Branded app icon | PASS | `app/icon.svg` replaces default starter favicon |
| `/sitemap.xml` & `/robots.txt` | PASS | Both return HTTP 200; sitemap includes `hreflang` alternates; staging mode protects against premature indexing (`Disallow: /` + `noindex`) |
| Verified-only `MedicalClinic` JSON-LD | PASS | `lib/structured-data.ts` omits unverified telephone, street address, hours, services, practitioner details, and never emits `aggregateRating` or `review` (proven in `tests/unit/structured-data.test.ts`) |
| Lighthouse SEO (production mode `NEXT_PUBLIC_STAGING_PREVIEW=false`) | **100 / 100** | `0` failing SEO audits (`Failing SEO audits: []`) |
| Lighthouse SEO (staging mode default) | 66 / 100 (expected) | Intentionally sets `noindex` + `Disallow: /` until Gate 8 client sign-off |

---

## 2. WCAG 2.2 AA Accessibility Audit (Section 9 & 12.2)

- **Tool:** `@axe-core/playwright` (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`)
- **Surfaces Tested:**
  - `/` (English) at `1440×900` and `375×812` — **0 violations**
  - `/hi` (Hindi) at `1440×900` and `375×812` — **0 violations**
  - Open Mobile Navigation Drawer (`375×812`) — **0 violations**
  - Branded 404 Page (`/does-not-exist`) — **0 violations**
- **Defects Found & Fixed During Stage 7 Audit:**
  1. `color-contrast` (WCAG 1.4.3): `Approach.tsx` small numerals (`01`, `02`, `03`) changed from `#B87960` (`3.5:1`) to `#173B32` (`12.6:1`) with decorative clay accent rule.
  2. `definition-list` / `dlitem` (WCAG 1.3.1): `Location.tsx` flattened nested `<div>` inside `<dl>` to valid single-level `<div>` direct children.
  3. `label-content-name-mismatch` (WCAG 2.5.3): `Header.tsx`, `Footer.tsx`, `BrandMark.tsx`, and `LanguageSwitcher.tsx` updated to preserve visible labels (`Rehabify Physiotherapy`, `EN`, `हिंदी`) inside accessible names via `sr-only` suffixes.
- **Keyboard, Focus, Heading Hierarchy & Zoom:**
  - Tab order hits skip-to-content link first, then brand link with visible focus outline (`outlineStyle !== "none"`).
  - Logical heading order verified (`h1` count = 1, no skipped heading levels).
  - Narrow `320px` viewport verified with `0px` horizontal overflow and visible `<h1>`.
  - Reduced motion verified with `0` console/hydration errors and all sections at `opacity: 1`.

---

## 3. Performance & Core Web Vitals (Section 10 & 12.6)

### Lighthouse Results (Production Build, Headless Chrome)

| Profile | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS | Total Transfer |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| EN Mobile (`/`) | **98** | **100** | **100** | 66* (100 prod) | `0.9 s` | `0.9 s` | `160 ms` | `0` | `386 KiB` |
| EN Desktop (`/`) | **100** | **100** | **100** | 66* (100 prod) | `0.3 s` | `0.3 s` | `0 ms` | `0` | `386 KiB` |
| HI Mobile (`/hi`) | **98** | **100** | **100** | 66* (100 prod) | `0.9 s` | `0.9 s` | `160 ms` | `0` | `390 KiB` |

*\*Staging build intentionally serves `noindex` / `Disallow: /`. Verified `100 / 100` SEO with `NEXT_PUBLIC_STAGING_PREVIEW=false`.*

### Target Comparison
- **LCP:** `0.9 s` mobile / `0.3 s` desktop — well under `<= 2.5 s` target.
- **CLS:** `0` across all runs — well under `<= 0.1` target.
- **Main CTA usability:** Primary WhatsApp & Call CTAs render in static SSR HTML immediately without waiting for heavy JS or 3D assets.

### Largest Static Build Assets (`.next/static`)
- Largest JS chunks: `225K` (React/Next runtime), `182K`, `110K`, `53K`, `46K`, `37K` (uncompressed on disk; gzipped transfer total including fonts + HTML + CSS is `386–390 KiB`).
- Self-hosted subsetted fonts (`woff2`): `118K` (Noto Sans Devanagari), `25K` & `24K` (Manrope).
- CSS bundle: `47K` uncompressed.

---

## 4. Automated Test & CI Verification

- `pnpm typecheck`: **PASS** (`tsc --noEmit`)
- `pnpm lint`: **PASS** (`eslint .`)
- `pnpm test`: **PASS** (3 files, 10/10 tests)
- `pnpm build`: **PASS** (all 8 routes 100% static)
- `pnpm test:e2e`: **PASS** (2 files, 12/12 tests in `10.4s`, including `axe-core` WCAG 2.2 AA & SEO suite)
- **CI Pipeline:** Added `.github/workflows/ci.yml` enforcing lint, typecheck, unit tests, build, and Playwright E2E/axe checks on every push and PR to `main`.
