# Stage 8 & 9 — Vercel Deployment, Client UAT & Rollback Runbook

**Repository:** `Jonsnowdad/rehabify-physiotherapy-center`  
**Hosting Target:** Vercel (Next.js App Router, `pnpm`)  
**Reference:** Master Bible Sections 11 (Stages 8–10), 16, 18, and Appendix A/B

---

## 1. Staging Deployment on Vercel (Stage 8)

### Option A — GitHub Auto-Deploy (Recommended)
1. Open Vercel Import: `https://vercel.com/new/import?s=https://github.com/Jonsnowdad/rehabify-physiotherapy-center`
2. Framework preset is auto-detected as **Next.js** (confirmed in `vercel.json`) with `pnpm` (`packageManager: pnpm@12.21.0`).
3. Set Environment Variables (for both **Preview** and **Production** until Gate 8 written approval):
   - `NEXT_PUBLIC_STAGING_PREVIEW=true` (keeps staging banner visible and serves `noindex` + `robots.txt` `Disallow: /`)
4. Deploy. `config/site.ts` automatically resolves canonical URLs, `hreflang`, sitemap, and Open Graph URLs from Vercel's `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`.

### Option B — CLI Deployment (with `VERCEL_TOKEN`)
```bash
npx vercel --yes --token "$VERCEL_TOKEN"
```

---

## 2. Client UAT Checklist (Send to Dr. Kritika Yadav)

Test on a real iPhone and real Android phone over mobile data:
- [ ] Open staging `/` (English) and `/hi` (Hindi) and confirm copy reads naturally.
- [ ] Tap **WhatsApp Enquiry** in English and Hindi — verify it opens the clinic's own WhatsApp account with the prefilled enquiry text.
- [ ] Tap **Call Clinic** — verify the phone dialler opens `083494 17125` and reaches the clinic.
- [ ] Tap **Open Directions** — confirm whether the map destination matches the exact clinic pin (supply the exact Google Maps Place URL if different).
- [ ] Tap **Instagram** — confirm `@that_exercise_doctor` opens the right profile.
- [ ] Confirm Appendix A items (official logo, approved practitioner portrait, clinic exterior/interior photos, confirmed service list, credentials/bio, opening days & hours, appointment policy).

---

## 3. Production Go-Live Cutover (Stage 9 — ONLY After Written Gate 8 Approval)

1. Replace all staging placeholders in `config/clinic.ts`, `content/en.ts`, `content/hi.ts`, and `public/images/` and mark verified fields `status: "verified"`.
2. Record written approval in `docs/content-approval.md` and `docs/release-checklist.md` (Appendix B).
3. Run full CI (`pnpm typecheck && pnpm lint && pnpm test && pnpm build && pnpm test:e2e`) and merge approved PR to `main`.
4. In Vercel Project Settings → Environment Variables (**Production** only):
   - Set `NEXT_PUBLIC_STAGING_PREVIEW=false`
   - Set `NEXT_PUBLIC_SITE_URL=https://<confirmed-production-domain>`
5. Connect and verify custom domain + HTTPS redirect in Vercel Domains.
6. Trigger production redeploy from the approved commit and run post-deploy smoke checks (`/`, `/hi`, `/en` → 308 `/`, `/sitemap.xml`, `/robots.txt` now `Allow: /`, `/opengraph-image`, WhatsApp EN/HI, Call, Maps, Instagram, 404).
7. Update Google Business Profile **Website** link to the verified production URL.
8. Record deployment commit SHA, timestamp, and schedule 24h / 7d / 30d post-launch checks (Stage 10).

---

## 4. Instant Rollback Procedure (Section 16.3)

Rollback immediately if the homepage fails to load, WhatsApp/phone routes to the wrong recipient, address/directions are materially wrong, `/hi` breaks, critical content is missing, or a privacy/layout blocker appears:

1. Open Vercel Dashboard → **Deployments** → select the previous known-good production deployment → click **Instant Rollback** (or run `npx vercel rollback <deployment-url>`).
2. Re-verify `/`, `/hi`, WhatsApp, Call, and Directions links immediately.
3. Notify Flopilot project owner and clinic representative.
4. Document root cause and corrective commit in `CHANGELOG.md` and re-run full CI + E2E before re-releasing.
