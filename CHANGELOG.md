# Changelog

All notable milestone changes to the Rehabify Physiotherapy Clinic website are recorded here.

## [Unreleased]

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
