# Deploy: readable small type on indigotango.us

Live host is **Firebase Hosting** (site `indigo-tango-website` / [indigotango.us](https://indigotango.us)). Not Webflow. Do not point DNS at Webflow.

`hosting-patches/` is an **overlay** of live HTML captured **29 Nov 2026** (Last-Modified **Tue, 24 Nov 2026 19:42:02 GMT**) plus one new stylesheet. Public copy has **no dollar prices**.

**Do not** `firebase deploy` with `public: hosting-patches`. That folder is patched HTML plus one CSS file. Deploying it as the whole site would wipe images, JS, and the rest of the tree.

**Do not** deploy `firebase-site/public/` as a replacement for the live tree. That snapshot is **12 Nov 2026**. The 24 Nov live site added `/how-work-moves`, `/ai-consultant-atlanta`, `/merch`, and later CSS. Replacing live with the snapshot would drop those routes.

This repo does not contain Firebase credentials. This PR does not deploy.

## Exact steps Shawn should run

From the **same local public folder last used to deploy indigotango.us** (the full 24 Nov tree that includes `/style.css`, `/app.js`, `/assets`, `/how-work-moves`, `/merch`, etc.):

```bash
PUBLIC=/path/to/your-last-firebase-public-folder
PATCH=/path/to/indigo-tango-website/hosting-patches

# 1. New stylesheet
cp "$PATCH/readable-type-20261129.css" "$PUBLIC/readable-type-20261129.css"

# 2. Overlay HTML (live 24 Nov pages + one stylesheet link)
cp "$PATCH/index.html" "$PUBLIC/index.html"
cp "$PATCH/404.html" "$PUBLIC/404.html"
mkdir -p "$PUBLIC/services" "$PUBLIC/about" "$PUBLIC/how-work-moves" \
         "$PUBLIC/ai-consultant-atlanta" "$PUBLIC/contact" "$PUBLIC/faqs" \
         "$PUBLIC/assessment" "$PUBLIC/engagements" "$PUBLIC/schedule-assessment" \
         "$PUBLIC/industries" "$PUBLIC/blog" "$PUBLIC/blog/agency-client-reporting-automation" \
         "$PUBLIC/blog/automation-that-survives-real-operations" \
         "$PUBLIC/blog/missed-call-sms-recovery" "$PUBLIC/privacy-policy" \
         "$PUBLIC/merch" "$PUBLIC/integration/ai-request-processing"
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
cp "$PATCH/integration/ai-request-processing/index.html" \
   "$PUBLIC/integration/ai-request-processing/index.html"

# 3. Deploy the full public tree, not hosting-patches alone
cd "$PUBLIC"
firebase deploy --only hosting --site indigo-tango-website
```

If the Firebase project ID is not the default, add `--project <project-id>` (site id on live: `indigo-tango-website`).

After deploy, confirm captions, chips, footer, form labels, and feature-card copy are larger / lighter teal, and that public pages still have **no** `$4,500` / `$12,000` / `$15,000` / `$2,500` / `$4,000` / `$5,500`.

## What this overlay does not change

- Intake still uses the Google Forms second step.
- Open Graph tags (PR #9) and the Keep People In Control graphic (PR #10) are not in this overlay. If those land first, re-add the one stylesheet link (`/readable-type-20261129.css`) to those HTML files instead of copying this PR’s HTML over them.
- Stale Eleventy sources at the repository root are not the live site and were not updated.
