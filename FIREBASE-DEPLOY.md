# Overlay How Work Moves art (this branch)

The live site is **not** generated from `firebase-site/public/` (that tree is a 12 Nov backup). Deploy is **overlay-on-live-tree only**.

Do **not**:

- `firebase deploy` with `public` pointed at `hosting-patches/`
- `firebase deploy` with `public` pointed at `firebase-site/public/`
- replace the whole hosting tree with this patch set

## Files this overlay adds

Copy these onto the **last deployed public tree**, then deploy that combined tree:

| Source in this repo | Destination on the live public tree |
| --- | --- |
| `hosting-patches/how-work-moves/index.html` | `how-work-moves/index.html` |
| `hosting-patches/how-work-moves-art-20261130.css` | `how-work-moves-art-20261130.css` |
| `hosting-patches/assets/how-work-moves-handoff-20261130.svg` | `assets/how-work-moves-handoff-20261130.svg` |
| `hosting-patches/assets/how-work-moves-handoff-mobile-20261130.svg` | `assets/how-work-moves-handoff-mobile-20261130.svg` |

Leave every other live file in place (intake CSS, `app.js?v=intake-20261129`, Let’s Talk → `/assessment`, etc.).

Then:

```bash
firebase deploy --only hosting --site indigo-tango-website
```

Confirm `https://indigotango.us/how-work-moves` shows the process diagram under the hero, with no public dollar prices.
