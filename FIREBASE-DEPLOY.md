# Deploy: native Assessment intake and IA cleanup on indigotango.us

Live host is **Firebase Hosting** (site `indigo-tango-website` / [indigotango.us](https://indigotango.us)). Not Webflow. Do not point DNS at Webflow.

`hosting-patches/` is an **overlay** of live HTML captured **29 Nov 2026** (Last-Modified **Sun, 29 Nov 2026 13:27:42 GMT** — the live tree that already includes PRs 9–11). Public copy has **no dollar prices**.

**Do not** `firebase deploy` with `public: hosting-patches`. That folder is patched HTML, `app.js`, `services.js`, one CSS file, and `sitemap.xml`. Deploying it as the whole site would wipe images and the rest of the tree.

**Do not** deploy `firebase-site/public/` as a replacement for the live tree. That snapshot is **12 Nov 2026**.

This repo does not contain Firebase credentials. This PR does not deploy.

## What this overlay changes

1. **One native Assessment submit.** `/assessment` and `/contact` send on this page (no Google Forms hop). Delivery uses FormSubmit → `support@indigotango.us` until Shawn connects a webhook (see below).
2. **One Assessment URL.** Header **Let’s Talk**, footer Assessment links, and home **Find your opportunity** go to `/assessment`. `/schedule-assessment` 301s there. Services and Engagements keep process copy and point at that form.
3. **Contact “How can we help?”** is a real list plus a dropdown, not a dashed blob.
4. **Leftover `/integration/*` 404s** after those directories are deleted from the public tree (template junk such as invoice-processing “Data hub”).

## Exact steps Shawn should run

From the **same local public folder last used to deploy indigotango.us** (the 29 Nov tree that already has OG tags, the Keep People in Control graphic, and `readable-type-20261129.css`):

```bash
PUBLIC=/path/to/your-last-firebase-public-folder
PATCH=/path/to/indigo-tango-website/hosting-patches

# 1. Overlay HTML, JS, CSS, sitemap
cp "$PATCH/index.html" "$PUBLIC/index.html"
cp "$PATCH/404.html" "$PUBLIC/404.html"
cp "$PATCH/app.js" "$PUBLIC/app.js"
cp "$PATCH/services.js" "$PUBLIC/services.js"
cp "$PATCH/intake-ia-20261129.css" "$PUBLIC/intake-ia-20261129.css"
cp "$PATCH/sitemap.xml" "$PUBLIC/sitemap.xml"

mkdir -p "$PUBLIC/services" "$PUBLIC/about" "$PUBLIC/how-work-moves" \
         "$PUBLIC/ai-consultant-atlanta" "$PUBLIC/contact" "$PUBLIC/faqs" \
         "$PUBLIC/assessment" "$PUBLIC/engagements" "$PUBLIC/schedule-assessment" \
         "$PUBLIC/industries" "$PUBLIC/blog" "$PUBLIC/blog/agency-client-reporting-automation" \
         "$PUBLIC/blog/automation-that-survives-real-operations" \
         "$PUBLIC/blog/missed-call-sms-recovery" "$PUBLIC/privacy-policy" \
         "$PUBLIC/merch"
cp "$PATCH/services/index.html" "$PUBLIC/services/index.html"
cp "$PATCH/about/index.html" "$PUBLIC/about/index.html"
cp "$PATCH/how-work-moves/index.html" "$PUBLIC/how-work-moves/index.html"
cp "$PATCH/ai-consultant-atlanta/index.html" "$PUBLIC/ai-consultant-atlanta/index.html"
cp "$PATCH/contact/index.html" "$PUBLIC/contact/index.html"
cp "$PATCH/faqs/index.html" "$PUBLIC/faqs/index.html"
cp "$PATCH/assessment/index.html" "$PUBLIC/assessment/index.html"
cp "$PATCH/engagements/index.html" "$PUBLIC/engagements/index.html"
cp "$PATCH/schedule-assessment/index.html" "$PUBLIC/schedule-assessment/index.html"
cp "$PATCH/industries/index.html" "$PUBLIC/industries/index.html"
cp "$PATCH/blog/index.html" "$PUBLIC/blog/index.html"
cp "$PATCH/blog/agency-client-reporting-automation/index.html" \
   "$PUBLIC/blog/agency-client-reporting-automation/index.html"
cp "$PATCH/blog/automation-that-survives-real-operations/index.html" \
   "$PUBLIC/blog/automation-that-survives-real-operations/index.html"
cp "$PATCH/blog/missed-call-sms-recovery/index.html" \
   "$PUBLIC/blog/missed-call-sms-recovery/index.html"
cp "$PATCH/privacy-policy/index.html" "$PUBLIC/privacy-policy/index.html"
cp "$PATCH/merch/index.html" "$PUBLIC/merch/index.html"

# 2. 404 leftover catalog URLs (do this even if firebase.json redirects are updated)
rm -rf "$PUBLIC/integration" "$PUBLIC/integrations-category"

# 3. Merge redirects into the firebase.json that sits *beside* $PUBLIC
#    (not inside public/). Copy the redirects array from hosting-patches/firebase.json:
#    /schedule-assessment and /schedule-assessment/ → /assessment (301)
#    Keep the existing /pricing → /engagements redirects.

# 4. Deploy the full public tree, not hosting-patches alone
cd "$(dirname "$PUBLIC")"
firebase deploy --only hosting --site indigo-tango-website
```

If the Firebase project ID is not the default, add `--project` (site id on live: `indigo-tango-website`).

After deploy, confirm:

- Header **Let’s Talk** lands on `/assessment` (not `/schedule-assessment`)
- Assessment and Contact submit on-page (no Google Forms)
- Contact “How can we help?” is a list + dropdown
- `/integration/invoice-processing` is the branded **404**
- Public pages still have **no** `$4,500` / `$12,000` / `$15,000` / `$2,500` / `$4,000` / `$5,500`

## Form backend (Shawn — required for live delivery)

The on-page submit is wired. Email will not arrive until Shawn does **one** of these:

1. **Activate FormSubmit (fastest).** Submit the Assessment once after deploy. FormSubmit emails `support@indigotango.us` a confirmation link. Click it. Later enquiries go to that inbox. Or
2. **Swap the endpoint.** In `app.js`, set `window.INDIGO_INTAKE_ENDPOINT` (or change `INTAKE_ENDPOINT`) to a Formspree / Zapier / Make / Macro webhook URL, then redeploy `app.js`.

Until that step, the visitor still stays on-site; a failed send tells them to email `support@indigotango.us` and keeps their answers on the page.

Do **not** put API keys in git.

## What this overlay does not change

- Industries catalog layout, merch in the footer, `/pricing` → `/engagements`
- Orphan blog post `/blog/the-future-of-ai-driven-business-growth` (still 200 if that file remains)
- Stale Eleventy sources at the repository root
