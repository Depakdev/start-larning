# Image Guide — Pittsburgh Hydration Clinic

## How images work on this site

Every `<img>` uses a **three-tier fallback**, handled by `imgFallback()` in `js/main.js`:

| Tier | Source | When it's used |
|---|---|---|
| **1** | `images/<filename>.jpg` | Always tried first. **Drop your own file here and it wins.** |
| **2** | The `data-stock="https://images.unsplash.com/…"` URL on the tag | Used if tier 1 is missing. Free stock photo, needs an internet connection. |
| **3** | On-brand SVG gradient | Used if both fail. It is a real image, so there is no broken icon, no alt text and no label — just a soft cream/blush block. |

So: **to use your own photo, just save it into `images/` with the exact filename below.** No HTML editing required.

To drop the stock photos entirely, delete the `data-stock="…"` attribute from the tag.

---

## Required filenames

Save as `.jpg` (or `.webp` — then update the `src` extension). Recommended sizes are minimums; larger is fine.

### Shared across pages

| Filename | Where | Size | Subject |
|---|---|---|---|
| `favicon.svg` | Browser tab | 34×40 | Site icon *(already included)* |
| `pittsburgh-night.jpg` | CTA band, all pages | 2000×900 | Pittsburgh skyline at night — used at 34% opacity over the dark band |

### Home — `index.html`

| Filename | Size | Subject |
|---|---|---|
| `hero-nurse-iv.jpg` | 2000×1200 | Nurse preparing an IV line. **Keep the subject on the right third** — the left side is covered by the text scrim |
| `iv-kit-home.jpg` | 1400×1050 | Calm living room set up for a home infusion |
| `who-professional.jpg` | 800×550 | Professional working at a desk |
| `who-active.jpg` | 800×550 | Athlete stretching / post-training |
| `who-traveler.jpg` | 800×550 | Travel scene — aircraft wing, airport, sunset |
| `who-wellness.jpg` | 800×550 | Person relaxing, natural light |
| `pittsburgh-skyline.jpg` | 1600×1000 | Pittsburgh skyline / bridges at golden hour |

### Services — `services.html`

| Filename | Size | Subject |
|---|---|---|
| `services-hero.jpg` | 2000×900 | Nurse adjusting an IV bag |
| `service-iv-therapy.jpg` | 900×600 | IV line / drip chamber close-up |
| `service-vitamin-therapy.jpg` | 900×600 | Vitamin vials and ampoules |
| `service-hydration-therapy.jpg` | 900×600 | Water pouring / hydration imagery |
| `iv-therapy-detail.jpg` | 1200×900 | Nurse checking on a client mid-infusion |
| `vitamin-therapy-detail.jpg` | 1200×900 | Prepared infusion bag with ampoules |
| `hydration-therapy-detail.jpg` | 1200×900 | IV fluid bag on a stand, soft light |

### About — `about.html`

| Filename | Size | Subject |
|---|---|---|
| `about-hero.jpg` | 2000×900 | Nurse smiling, preparing for a home visit |
| `about-story.jpg` | 1200×900 | Comfortable room prepared for an infusion |
| `about-team.jpg` | 1200×900 | Healthcare professional in scrubs |

### Locations — `locations.html`

| Filename | Size | Subject |
|---|---|---|
| `locations-hero.jpg` | 2000×900 | Pittsburgh skyline across the river |
| `location-shadyside.jpg` | 1000×625 | Leafy street, elegant townhouses |
| `location-squirrel-hill.jpg` | 1000×625 | Quiet tree-lined residential street |
| `location-lawrenceville.jpg` | 1000×625 | Loft interior, exposed brick, creative district |
| `location-oakland.jpg` | 1000×625 | University / institutional architecture |
| `mobile-service.jpg` | 1200×900 | Infusion setup in a domestic room |

### Contact — `contact.html`

| Filename | Size | Subject |
|---|---|---|
| `contact-hero.jpg` | 2000×900 | Clinician talking with a client |

---

## Where to get free photos

The `data-stock` URLs already in the HTML are verified working Unsplash photos. To find replacements:

- **Unsplash** — <https://unsplash.com> (search: `iv therapy`, `nurse`, `pittsburgh`, `wellness`)
- **Pexels** — <https://pexels.com>
- **Pixabay** — <https://pixabay.com>

## Optimisation checklist

- Export at the sizes above — larger files slow the page with no visible gain.
- Convert to **WebP** if you can (~30% smaller). If you do, update the `src` extension in the HTML.
- Keep hero images under ~300 KB, cards under ~120 KB.
- Every `<img>` already has `width`/`height` set, so replacing files causes **no layout shift**.

## Alt text

Alt text is already written for every image and describes the *intended* subject. If your replacement photo shows something different, update the `alt=""` attribute to match — screen-reader users depend on it.
