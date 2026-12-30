# Stage 0 — Repository & Environment Audit

**Project:** Rehabify Physiotherapy Clinic Website  
**Owner:** Flopilot  
**Repository:** `Jonsnowdad/rehabify-physiotherapy-center`  
**Audit Date:** 2026-12-30  
**Branch:** `feat/rehabify-website`

---

## 1. Repository Audit

- **Initial state:** Greenfield GitHub repository created with an auto-generated `README.md` (`85227b9 Initial commit` on `main`).
- **Existing source code:** None.
- **Existing visual assets:** None.
- **Reusable code:** None (clean slate).

---

## 2. Environment & Toolchain Inventory

| Tool | Version | Status |
| :--- | :--- | :--- |
| Node.js | `v22.23.5` | Installed |
| npm | `12.2.2` | Installed |
| pnpm | `12.21.0` | Installed |
| git | `2.56.1` | Installed & authenticated |

### Planned Dependency Stack (Pending Stage 3 Approval)
- **Framework:** Next.js (App Router, current stable), React, TypeScript (strict mode)
- **Styling:** Tailwind CSS + CSS custom properties for design tokens
- **Icons:** `lucide-react`
- **Motion (Stage 5):** `motion` (Framer Motion) — added only after Stage 4 static foundation is verified
- **Testing:** `vitest` (unit), `@playwright/test` + `@axe-core/playwright` (E2E & accessibility)
- **3D / GSAP:** Deferred — will only be introduced if justified after measuring Stage 4/5 performance baselines

---

## 3. Baseline Capture

- **Baseline screenshot:** Not applicable (greenfield repository; no prior app).
- **Baseline runtime errors:** None.

---

## 4. Risk Register

| Risk | Severity | Mitigation |
| :--- | :--- | :--- |
| Unverified clinical claims / services | High | Gate 1 content lock; omit or mark unconfirmed items as internal staging placeholders |
| Two phone numbers from GBP (`083494 17125` vs `+91 96623 22962`) | High | Confirm call vs. WhatsApp roles in `config/clinic.ts`; test on real mobile devices |
| Exact Google Maps pin unconfirmed | High | Require client-verified place URL/pin before launch |
| Missing real clinic photos & practitioner portrait | Medium | Use tasteful abstract/illustrative placeholders clearly marked as illustrative until client supplies consented photos |
| Hindi translation & medical terminology accuracy | Medium | Complete bilingual dictionaries (`content/en.ts`, `content/hi.ts`) + fluent & practitioner review before Gate 8 |
| Motion/3D hurting mobile performance | Medium | Static-first build (Stage 4), `prefers-reduced-motion` fallback, mid-range Android & throttled network tests |
| Public repository visibility | Low | Confirm whether `Jonsnowdad/rehabify-physiotherapy-center` should remain public or switch to private |

---

## 5. Proposed Implementation Sequence

1. **Stage 0 (Current):** Repo creation, branch setup, baseline audit, governance docs (`docs/stage-0-audit.md`, `docs/content-approval.md`, `docs/release-checklist.md`).
2. **Stage 1:** Client fact verification & content lock (or staging approval with clearly marked pending placeholders while awaiting Dr. Kritika's sign-off).
3. **Stage 2:** UX & visual design tokens, typography (Manrope + Noto Sans Devanagari), desktop/mobile wireframes, motion & reduced-motion storyboards.
4. **Stage 3:** Next.js App Router + strict TypeScript foundation, `/` (EN) and `/hi` (HI) routing, centralized `config/clinic.ts`, linting & test harnesses.
5. **Stage 4:** Static, accessible, responsive page build (all 9 sections) usable without animation.
6. **Stage 5:** Restrained motion & 3D-inspired hero visual with `prefers-reduced-motion` fallback and performance verification.
7. **Stage 6:** Functional integration & verification of all CTAs (WhatsApp EN/HI, Call, Maps, Instagram, language switch, mobile nav).
8. **Stage 7:** SEO (`hreflang`, canonical, sitemap, robots, verified-only JSON-LD), WCAG 2.2 AA audit, Core Web Vitals checks.
9. **Stage 8:** Staging deployment & client UAT with Dr. Kritika.
10. **Stage 9–10:** Approved production launch, Google Business Profile update, and 24h/7d/30d monitoring.
