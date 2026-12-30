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
| F-01 – F-16 | Functional | Core navigation, EN/HI switching, CTAs, deep links, 404 | Pending | — |
| A-01 – A-10 | Accessibility & Motion | Reduced motion, keyboard, focus, headings, contrast, 200% zoom | Pending | — |
| R-01 | Responsive | Target widths 320px to 1920px, Hindi wrapping, no overflow | Pending | — |
| S-01 | SEO | Titles, meta, H1, canonical, hreflang, sitemap, robots, JSON-LD | Pending | — |
| P-01 | Performance | Lighthouse mobile/desktop, CWV, throttled network | Pending | — |

---

## 3. Release Sign-Off (Appendix B)

- **Flopilot project owner:** ____________________
- **Clinic representative:** ____________________
- **Approved preview URL:** ____________________
- **Approved content version:** ____________________
- **Approved production domain:** ____________________
- **Go-live approval date:** ____________________
- **Outstanding issues accepted (if any):** ____________________
