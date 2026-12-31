# Release Checklist & QA Sign-Off

Follows Master Bible Sections 12, 16, 18, and Appendix B.  
**Final Rule:** No production launch until the clinic representative has approved the content, contact details, location, visual presentation, and preview experience.

---

## 1. Definition of Done (Section 18)

### Business Accuracy
- [ ] Clinic identity confirmed
- [ ] Address and Google Maps pin confirmed
- [ ] Phone and WhatsApp numbers confirmed and call/message tested
- [ ] Practitioner details approved
- [ ] Service list approved
- [ ] Opening hours approved or omitted
- [ ] All imagery licensed / consented (see `docs/content-approval.md`)
- [ ] Client has approved English and Hindi copy

### Product Quality
- [x] Responsive across target widths (`320px`, `360px`, `375px`, `768px`, `1024px`, `1440px` — verified 0px overflow in EN & HI)
- [x] English (`/`) and Hindi (`/hi`) complete and equivalent (100% key parity unit-tested)
- [x] All CTAs work (WhatsApp EN/HI, Phone, Directions, Instagram — verified locally; real-device call/WhatsApp test required in Stage 8)
- [x] No dead buttons or placeholder links (verified in E2E)
- [x] Motion is restrained and optional
- [x] Reduced-motion mode works (`prefers-reduced-motion: reduce`, 0 hydration errors)
- [x] WCAG 2.2 AA accessibility checks completed (`axe-core` 0 violations; Lighthouse Accessibility 100)
- [x] SEO basics completed (`hreflang`, canonical, sitemap, robots, OG image, verified-only JSON-LD; Lighthouse SEO 100 in prod mode)
- [x] Performance checks completed (Lighthouse Mobile 98 / Desktop 100, LCP 0.9s, CLS 0)

### Engineering Quality
- [x] Production build passes
- [x] Typecheck passes
- [x] Lint passes
- [x] Unit tests pass (10/10)
- [x] Critical E2E tests pass (12/12 including `axe-core` & SEO)
- [x] No console errors on key journeys
- [x] No missing assets
- [x] No exposed secrets
- [ ] Deployment and rollback documented (production domain/host pending Stage 8–9)

### Release
- [ ] Staging reviewed by Flopilot
- [ ] Client UAT completed (including real mobile device testing)
- [ ] Written go-live approval received
- [ ] Production smoke tests passed
- [ ] Google Business Profile updated after live verification
- [ ] Post-launch monitoring scheduled (24h, 7d, 30d)

---

## 2. QA Test Matrix Summary (Section 12)

| ID | Category | Test | Result | Evidence |
| :--- | :--- | :--- | :--- | :--- |
| F-01 – F-16 | Functional | Core navigation, EN/HI switching, CTAs, deep links, 404 | PASS (Local prod) | `pnpm test:e2e` (`tests/e2e/rehabify.spec.ts`, 2026-12-31) |
| A-01 – A-10 | Accessibility & Motion | WCAG 2.2 AA `axe-core`, reduced motion, keyboard, focus, headings, contrast, 320px/zoom, mobile drawer | PASS (Local prod) | `pnpm test:e2e` (`tests/e2e/accessibility-seo.spec.ts`, 0 violations) & Lighthouse Accessibility `100` |
| R-01 | Responsive | Target widths 320px, 360px, 375px, 768px, 1024px, 1440px (EN & HI) | PASS (Local prod) | `pnpm test:e2e` (`0px` horizontal overflow across all widths) |
| S-01 | SEO | Titles, meta, H1, canonical, hreflang, OG image, sitemap, robots, verified-only JSON-LD | PASS (Local prod) | `pnpm test:e2e`, `tests/unit/structured-data.test.ts`, Lighthouse prod-mode SEO `100` |
| P-01 | Performance | Lighthouse mobile/desktop, CWV, bundle inventory | PASS (Local prod) | `docs/stage-7-audit-report.md` (Mobile 98 / Desktop 100, LCP 0.9s, CLS 0, 386 KiB) |

---

## 3. Release Sign-Off (Appendix B)

- **Flopilot project owner:** ____________________
- **Clinic representative:** ____________________
- **Approved preview URL:** ____________________
- **Approved content version:** ____________________
- **Approved production domain:** ____________________
- **Go-live approval date:** ____________________
- **Outstanding issues accepted (if any):** ____________________
