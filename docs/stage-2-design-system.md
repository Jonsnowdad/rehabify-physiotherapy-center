# Stage 2 — UX Architecture, Visual Design System & Motion Storyboard

**Project:** Rehabify Physiotherapy Clinic Website  
**Owner:** Flopilot  
**Location:** Makronia, Sagar, Madhya Pradesh, India  
**Status:** Design specification (staging build uses clearly marked placeholders for unconfirmed client facts & photography)

---

## 1. Sitemap & Route Architecture

Single-page editorial experience with clear anchor navigation and first-class bilingual parity:

| Route | Locale | `<html lang>` | Purpose |
| :--- | :--- | :--- | :--- |
| `/` | English (`en`) | `en` | Default English homepage |
| `/hi` | Hindi (`hi`) | `hi` | Complete Hindi homepage (Devanagari) |
| `/en` | Redirect | — | Permanent redirect (`308`) to `/` to prevent duplicate canonical URLs |
| `/sitemap.xml` | Both | — | Generated sitemap with `hreflang` alternates |
| `/robots.txt` | Both | — | Robots directives referencing sitemap |
| `404` (`not-found`) | Active locale | `en` / `hi` | Friendly recovery page with link back to homepage |

### Section Anchor Map (Preserved Across Language Switch)
1. `#top` — Hero
2. `#approach` — Our Approach (`हमारा दृष्टिकोण`)
3. `#care-areas` — Care Areas (`देखभाल के क्षेत्र`)
4. `#journey` — Patient Journey (`आपकी यात्रा`)
5. `#about` — About the Practitioner (`चिकित्सक परिचय`)
6. `#visit` — Visit Us / Location (`क्लिनिक और संपर्क`)
7. `#enquire` — Final CTA Band

---

## 2. Validated Design Tokens (WCAG 2.2 AA Calibrated)

Master Bible initial tokens were audited for WCAG 2.2 AA contrast (`≥ 4.5:1` normal text, `≥ 3:1` large text & UI components). One token (`Muted`) was darkened from `#68736B` to `#525D55` so secondary copy passes AA on both Warm Ivory and Pale Sage surfaces.

| Token | CSS Variable | Value | Contrast Verification & Usage |
| :--- | :--- | :--- | :--- |
| Forest | `--color-forest` | `#173B32` | Primary dark surfaces, display headings, primary buttons (`10.8:1` on Warm Ivory) |
| Deep Forest | `--color-deep-forest` | `#102B25` | Footer, cinematic dark bands, high-emphasis hover states (`13.4:1` with Warm Ivory) |
| Sage | `--color-sage` | `#A9B9A5` | Secondary text on Deep Forest (`7.3:1`), subtle decorative hairlines & panels |
| Pale Sage | `--color-pale-sage` | `#E5EBE2` | Tinted section surfaces, cards, placeholder frames |
| Warm Ivory | `--color-ivory` | `#F6F3EC` | Primary page canvas |
| Paper White | `--color-paper` | `#FFFEFB` | Elevated cards, header surface, clean content panels |
| Clay | `--color-clay` | `#B87960` | Restrained warm highlight (rules, small decorative accents, large numerals on dark only; never small text on light) |
| Ink | `--color-ink` | `#202722` | Main body copy (`13.8:1` on Warm Ivory, `12.6:1` on Pale Sage) |
| Muted | `--color-muted` | `#525D55` | Secondary labels & captions (tuned from `#68736B` for `6.1:1` on Ivory, `5.6:1` on Pale Sage) |
| Border | `--color-border` | `#DCE1D9` | Hairline dividers, card outlines, table rules |
| Focus Ring | `--color-focus` | `#173B32` + `#FFFEFB` offset | High-visibility `2px` outline with `3px` offset across light and dark bands |

---

## 3. Typography & Bilingual Pairing

- **Latin (`en`):** `Manrope` (weights 400, 500, 600, 700) via `next/font/google` (self-hosted at build time, `display: "swap"`).
- **Devanagari (`hi`):** `Noto Sans Devanagari` (weights 400, 500, 600, 700) via `next/font/google` (self-hosted, full matra & conjunct coverage).
- **Language-aware typography rules:**
  - Hindi headings use slightly looser line-height (`1.28–1.35` vs `1.08–1.18` in Latin) and zero negative letter-spacing so Devanagari shirorekha (top bar) and upper/lower matras never clip or collide.
  - Body text: `16px`–`18px` (`1rem`–`1.125rem`), measure constrained to `60–68ch`, `line-height: 1.65` (EN) / `1.78` (HI).

### Fluid Type Scale
| Role | Mobile (360px) | Desktop (1440px) | Tracking (EN / HI) |
| :--- | :--- | :--- | :--- |
| Hero H1 | `2.25rem` (36px) | `4.25rem` (68px) | `-0.025em` / `0` |
| Section H2 | `1.75rem` (28px) | `2.75rem` (44px) | `-0.02em` / `0` |
| Card / Row H3 | `1.25rem` (20px) | `1.5rem` (24px) | `-0.01em` / `0` |
| Body Lead | `1.0625rem` (17px) | `1.25rem` (20px) | `0` / `0` |
| Body | `1rem` (16px) | `1.0625rem` (17px) | `0` / `0` |
| Eyebrow Label | `0.75rem` (12px) | `0.8125rem` (13px) | `+0.14em` uppercase / `+0.02em` |

---

## 4. Spacing, Grid & Responsive Breakpoints

- **Max container width:** `1240px` (`77.5rem`) with fluid horizontal padding (`clamp(1.25rem, 4vw, 3rem)`).
- **Section vertical rhythm:** `clamp(4rem, 8vw, 7.5rem)` generous editorial breathing room.
- **QA Breakpoints:** `320–360px`, `375–430px`, `768px`, `1024px`, `1366–1440px`, `1920px`.
- **Touch targets:** Minimum `44×44px` on all interactive buttons, nav items, language switcher controls, and menu toggles.

---

## 5. Desktop & Mobile Section Wireframes

### 5.1 Header & Mobile Navigation
- **Desktop (`>= 1024px`):** Single sticky bar (`72px` fixed height, no layout jump). Left: Rehabify wordmark (`<a>` to locale root). Center: 4 anchor links (`Our Approach`, `Care Areas`, `About`, `Visit Us`). Right: Language toggle (`EN | हिंदी`) + primary WhatsApp Enquiry button.
- **Mobile (`< 1024px`):** Left: Rehabify wordmark. Right: Compact `EN / हिंदी` toggle + Menu button (`44×44px`). Drawer slides in with Escape key close, focus trap/restoration, body scroll lock release on close, nav anchors, and primary WhatsApp + Call CTAs.
- **Staging Banner (non-production only):** Subtle, honest top notice indicating staging preview with pending client verification items; removable via single config flag (`isStagingPreview`).

### 5.2 Hero Section (Recomposed Separately for Desktop & Mobile)
- **Desktop:** Asymmetric 12-column editorial grid (7 cols typography & CTAs on left, 5 cols custom layered SVG/abstract kinetic movement composition on right). Warm ivory canvas with soft architectural framing.
  - Small tracked label: `Physiotherapy · Movement · Rehabilitation` (no pulsing dot pill).
  - H1: `"Movement is where life begins again."` (with equivalent natural Hindi heading).
  - Concise non-promissory intro referencing Makronia, Sagar.
  - Primary CTA: `Enquire on WhatsApp` (Forest `#173B32` fill, Paper White text).
  - Secondary CTA: `Call the Clinic` / `Explore Care Areas`.
- **Mobile:** Typography-first vertical stack so H1, value proposition, and primary WhatsApp CTA appear immediately above the fold without waiting for visual art; abstract movement motif sits cleanly below the CTAs in a compact aspect frame so it never obscures copy.

### 5.3 Approach Section (`#approach`)
- Editorial 2-column intro + 3 numbered horizontal/stacked pillars (`01 Listen`, `02 Understand`, `03 Next Steps`) separated by hairline `--color-border` dividers. No invented clinical protocol names.

### 5.4 Care Areas / Services Section (`#care-areas`)
- Structured horizontal editorial rows (`ServiceRow`) rather than generic icon-stuffed cards.
- **Staging state:** Explicitly notes that specific treatments are pending practitioner confirmation and invites visitors to contact the clinic on WhatsApp or phone to confirm availability for their needs. Each placeholder row is clearly tagged as pending confirmation in staging data so replacing it with approved services requires editing only `config/clinic.ts` and `content/{en,hi}.ts`.

### 5.5 Patient Journey (`#journey`)
- Deep Forest (`#102B25`) cinematic contrast band with 3 clear enquiry steps: `01 Reach Out` → `02 Discuss Needs & Availability` → `03 Arrange Your Visit`. Explicitly clarifies that clinic confirmation is required before an appointment is scheduled.

### 5.6 Practitioner Section (`#about`)
- Two-column editorial split: Left `4:5` portrait frame (clean architectural staging placeholder clearly marked *"Awaiting client-approved practitioner portrait"* — zero synthetic AI doctor photos). Right: Dr. Kritika Yadav (PT), pending-verification placeholders for credentials/bio/philosophy, and a subtle client-review note.

### 5.7 Clinic & Location Section (`#visit`)
- Two-column layout: Left contains structured contact ledger (Address in Makronia, Sagar; Call CTA; WhatsApp CTA; Directions CTA; Opening Hours marked *"Confirm directly with clinic — hours pending verification"*). Right contains an illustrative clinic space placeholder frame (*"Awaiting client-approved clinic photos"*) + clear Directions action (no unverified or tracking-heavy map iframe in MVP).

### 5.8 Final CTA & Footer
- Full-width Deep Forest closing band with direct WhatsApp + Call actions.
- Structured footer: Brand summary, quick anchor links, verified/pending contact details, Instagram link (`@that_exercise_doctor`), general information medical disclaimer (informational only; not medical advice or diagnosis), and copyright.

---

## 6. Motion & Reduced-Motion Storyboard

Motion is implemented strictly in **Stage 5** after **Stage 4** proves full usability without animation.

| Component | Standard Motion (Stage 5) | Timing & Easing | `prefers-reduced-motion: reduce` Fallback |
| :--- | :--- | :--- | :--- |
| Hero H1 & intro | Short staggered fade + `12px` upward settle | `480ms`, `cubic-bezier(0.22, 1, 0.36, 1)`, `70ms` stagger | Immediate visible render (`opacity: 1`, `transform: none`) |
| Hero movement motif | Slow orbital contour drift (`18s` gentle loop), paused offscreen | Linear / sine, GPU `transform` only | Static composed SVG illustration |
| Section headings | Subtle opacity + `14px` rise on intersection (`once: true`) | `450ms`, ease-out | Visible by default, no scroll trigger hide |
| Care area rows | `180ms` hairline color shift & subtle chevron nudge on hover/focus | `180ms`, ease-out | Instant focus/hover color change, no translation |
| Primary & secondary CTAs | `160ms` background transition & `scale(0.985)` active press | `160ms`, ease-out | Color transition only |
| Mobile menu drawer | `240ms` slide + backdrop fade | `240ms`, ease-out | Instant open/close |
| Sticky header | Hairline bottom border & subtle background opacity shift on scroll | `180ms`, ease | Static hairline border |

**Non-negotiable motion rules:**
- No content starts permanently hidden if JS fails or before hydration.
- No scroll-jacking, no auto-playing audio, no flashing effects.
- No heavy WebGL/Three.js bundle unless justified after measuring Stage 4/5 mobile performance; Stage 5 starts with lightweight layered SVG/CSS + `motion` (Framer Motion).

---

## 7. Asset & Fallback Register (Staging)

| Asset Slot | Staging Implementation | Production Requirement |
| :--- | :--- | :--- |
| Brand Wordmark | Clean typographic wordmark (`REHABIFY`) in Manrope + subtle geometric posture emblem SVG | Replace or pair with client-supplied vector logo |
| Hero Visual | Original abstract SVG human-spine / kinetic arc illustration (non-diagnostic, labelled illustrative) | Retain or upgrade after performance & client review |
| Practitioner Portrait | Framed Warm Ivory / Pale Sage architectural placeholder explicitly labelled pending client portrait | Client-supplied approved photograph of Dr. Kritika Yadav |
| Clinic Premises Visual | Framed architectural placeholder explicitly labelled pending client clinic photos | Real clinic exterior & interior photos supplied by client |
| Social Share (OG) Image | Programmatic static OG metadata graphic with brand typography | Review with client before production launch |
