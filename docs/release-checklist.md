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
- [ ] Responsive across widths (320–360px, 375–430px, 768px, 1024px, 1366–1440px, 1920px)
- [ ] English (`/`) and Hindi (`/hi`) complete and equivalent
- [ ] All CTAs work (WhatsApp EN/HI, Phone, Directions, Instagram)
- [ ] No dead buttons or placeholder links
- [ ] Motion is restrained and optional
- [ ] Reduced-motion mode works (`prefers-reduced-motion: reduce`)
- [ ] WCAG 2.2 AA accessibility checks completed
- [ ] SEO basics completed (`hreflang`, canonical, sitemap, robots, verified-only JSON-LD)
- [ ] Performance checks completed (LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1)

### Engineering Quality
- [ ] Production build passes
- [ ] Typecheck passes
- [ ] Lint passes
- [ ] Unit tests pass
- [ ] Critical E2E tests pass (Playwright)
- [ ] No console errors on key journeys
- [ ] No missing assets
- [ ] No exposed secrets
- [ ] Deployment and rollback documented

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
| F-01 – F-16 | Functional | Core navigation, EN/HI switching, CTAs, deep links, 404 | PASS (Local prod) | `pnpm test:e2e` (`tests/e2e/rehabify.spec.ts`, 2026-12-30, 8/8 passed) |
| A-01, A-04, A-05, A-08, A-10 | Accessibility & Motion | Reduced motion, H1 hierarchy, language attr, mobile drawer | PASS (Local prod) | `pnpm test:e2e` (zero hydration/console errors under `reducedMotion: "reduce"`); full axe-core audit scheduled for Stage 7 |
| R-01 | Responsive | Target widths 360px, 375px, 768px, 1024px, 1440px (EN & HI) | PASS (Local prod) | `pnpm test:e2e` (0px horizontal overflow across all widths) |
| S-01 | SEO | Titles, meta, H1, canonical, hreflang, sitemap, robots, JSON-LD | Pending (Stage 7) | Basic metadata/sitemap/robots verified; JSON-LD & full SEO audit in Stage 7 |
| P-01 | Performance | Lighthouse mobile/desktop, CWV, throttled network | Pending (Stage 7) | Scheduled for Stage 7 |

---

## 3. Release Sign-Off (Appendix B)

- **Flopilot project owner:** ____________________
- **Clinic representative:** ____________________
- **Approved preview URL:** ____________________
- **Approved content version:** ____________________
- **Approved production domain:** ____________________
- **Go-live approval date:** ____________________
- **Outstanding issues accepted (if any):** ____________________
