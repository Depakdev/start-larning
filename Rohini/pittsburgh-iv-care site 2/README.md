# Pittsburgh IV Care — website

Static site. Pure HTML, CSS and vanilla JavaScript. No build step, no
dependencies, no framework. Open `index.html` in a browser and it runs.

## Files

```
pittsburgh-iv-care/
├── index.html          Home
├── services.html       Services (9 drips + add-ons + FAQ)
├── about.html          About (story, values, standards, team)
├── locations.html      Service areas — Shadyside, Squirrel Hill,
│                       Lawrenceville, Oakland (no addresses, no map)
├── contact.html        Booking form, contact methods, FAQ
├── css/style.css       All styling + design tokens
├── js/main.js          Nav, scroll reveal, form validation, image slots
├── images/             Your photos go here — see images/IMAGES.md
└── README.md           This file
```

## Adding your photos

Everything is documented in **`images/IMAGES.md`** — it lists every filename
the site expects, the size to use, and what to search for.

Images resolve in three tiers, handled in `js/main.js`:

1. **Your file** — `images/<name>.jpg`. Always wins.
2. **Free stock photo** — Unsplash CDN, loaded only if your file is missing.
   All under the Unsplash License: commercial use, no attribution required.
3. **Generated artwork** — soft sage line-art scene picked from the filename,
   if the CDN is unreachable. Nothing ever renders blank or broken.

Two switches at the top of `js/main.js`:

- `USE_STOCK = false` — skip tier 2 and go straight to generated artwork
- `SHOW_SLOT_TAGS = true` — print each slot's filename over the image while
  you work out which photo goes where (off by default)

**Before launch:** self-host the stock photos rather than hotlinking, and
replace all the people shots (`team-*`, `about-founder`, `testimonial-*`,
`client-*`) with real photos of your actual team and clients.

## Design system

Matched to the reference brand palette (sage-olive green on warm cream).

| Token | Value | Role |
|---|---|---|
| `--green-600` | `#5F7345` | Primary buttons — 5.2:1 with white ✓ AA |
| `--green-500` | `#687B4B` | CTA band background — 4.6:1 with white ✓ AA |
| `--green-050` | `#EFF2E8` | Soft section backgrounds |
| `--cream-100` | `#FBF7F1` | Page background |
| `--cream-200` | `#F5EFE5` | Alternating sections, footer |
| `--ink` | `#1E2318` | Headings — 15.8:1 ✓ AAA |
| `--ink-2` | `#3A4232` | Body copy — 9.6:1 ✓ AAA |
| `--muted` | `#6A7263` | Secondary copy — 4.6:1 ✓ AA |

**Type:** Cormorant Garamond (headings) / Inter (body), loaded from Google
Fonts with `display=swap`.
**Icons:** inline SVG, Lucide style, 1.6–1.7 stroke. No emoji, no icon fonts.
**Spacing:** 4 / 8px rhythm throughout.
**Breakpoints:** 375 / 620 / 900 / 1024 / 1440.

## What the JavaScript does

- Mobile nav drawer with `aria-expanded`, Escape to close, auto-close on resize
- Sticky header shadow (rAF-throttled scroll)
- Scroll reveal with `IntersectionObserver`, 40ms stagger, disabled under
  `prefers-reduced-motion`
- Form validation: validates on blur (not per keystroke), error message sits
  under the field, focus jumps to the first problem on submit
- Image slot placeholders (see above)
- Auto-updating copyright year

## Wiring the forms to a real inbox

Forms currently simulate a submission so the UI is complete. To make them
live, pick one:

**Formspree** (no backend, ~2 minutes)

```html
<form class="form-grid form-grid--2" data-validate novalidate
      action="https://formspree.io/f/YOUR_ID" method="POST">
```

Then in `js/main.js`, in the submit handler, replace the `setTimeout` block
with `form.submit()`.

**Your own endpoint** — replace the `setTimeout` with a `fetch()` POST to your
API and keep the existing success/error status rendering.

## Before you go live

- [ ] Replace the phone number `(412) 555-0142` (search across all 5 files)
- [ ] Replace `hello@pittsburghivcare.com`
- [ ] Fill in the three `[Name]` placeholders on `about.html`
- [ ] Add real social URLs (currently `href="#"` in every footer)
- [ ] Write Privacy Policy, Terms and Accessibility pages, link them in the footer
- [ ] Confirm every price on `services.html`
- [ ] Have a clinician review the medical disclaimer wording
- [ ] Add your photos per `images/IMAGES.md`
- [ ] Point the forms at a real inbox

## Hosting

Drag the whole folder into Netlify Drop, Cloudflare Pages, or any static host.
It is plain files — no build command, no Node, nothing to install.
