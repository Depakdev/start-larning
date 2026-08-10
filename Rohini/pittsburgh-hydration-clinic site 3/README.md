# Pittsburgh Hydration Clinic — Website

Static site. Pure HTML, CSS and vanilla JavaScript. No build step, no dependencies, no framework.

## Run it

Double-click `index.html`, or serve the folder:

```bash
cd pittsburgh-hydration-clinic
python3 -m http.server 8000
# open http://localhost:8000
```

## Files

```
pittsburgh-hydration-clinic/
├── index.html         Home
├── services.html      Services (3 core services + treatment menu)
├── about.html         About
├── locations.html     Service areas
├── contact.html       Contact + booking form
├── css/style.css      All styling — design tokens at the top
├── js/main.js         Nav, FAQ, form validation, scroll reveal, image fallback
├── images/            Drop your photos here (see IMAGES.md)
├── IMAGES.md          Every image filename, size and subject
└── README.md
```

## Design system

Tokens live in `:root` at the top of `css/style.css`. Change a value there and it updates everywhere.

| Token | Value | Use |
|---|---|---|
| `--cream` | `#FDF8F2` | Page background |
| `--cream-alt` / `--sand` | `#FAF1E6` / `#F5E7D5` | Alternating sections |
| `--coral` | `#BB4F3A` | Primary buttons, solid fills |
| `--coral-dark` | `#9E4632` | Links, hover states |
| `--coral-bright` | `#DE7F6B` | Decorative only |
| `--dark` | `#2A1D16` | Footer, dark bands (espresso) |
| `--dark-deep` | `#1C120D` | CTA band base |
| `--gold` | `#7E5820` | Small text (eyebrows, labels) |
| `--gold-deco` | `#A97C33` | Icons, rules on light |
| `--gold-on-dark` | `#D6A254` | Icons, rules on dark |

**Type:** Cormorant Garamond (headings) / Montserrat (body), loaded from Google Fonts.

Every colour pair is verified against **WCAG 2.1 AA** — 4.5:1 for text, 3:1 for large text and graphics.

## Things you'll want to change

| What | Where |
|---|---|
| Phone number | Search `(412) 555-0134` and `tel:+14125550134` across all `.html` |
| Email | Search `hello@pittsburghhydrationclinic.com` |
| Hours | Footer + `contact.html` — search `8:00am` |
| Footer colour | `--dark` / `--dark-deep` in `css/style.css` |
| Prices | Currently "Contact for pricing". Swap the `.treat__meta` text in `index.html` and `services.html` |
| Photos | Drop files into `images/` using the names in `IMAGES.md` |

## Wiring up the contact form

The form validates fully client-side but **does not send anywhere yet**. In `js/main.js`, find the comment `---- Demo only: no backend wired up ----` (section 2.6) and replace that block with a `fetch()` to your endpoint, or point the `<form>` at Formspree / Netlify Forms / your own handler.

## What's included

- Sticky header, accessible mobile drawer (Escape, outside-click, resize all close it)
- Scroll-reveal animations, disabled automatically under `prefers-reduced-motion`
- Accessible FAQ disclosure widgets (`aria-expanded` + `aria-controls`)
- Form validation on blur with errors beside each field and focus moved to the first problem
- Three-tier image fallback so the layout never breaks — see `IMAGES.md`
- Responsive at 375 / 480 / 768 / 900 / 1024 / 1440, plus a landscape-phone rule
- Skip link, visible focus rings, 44px+ touch targets, sequential headings, one `<h1>` per page
- Print stylesheet

## Not included

- No backend, CMS, analytics or cookie banner
- Testimonials and the medical disclaimer are sample copy — have a professional review the disclaimer before you publish
