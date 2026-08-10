# Image slots

Drop your photos into this folder using the **exact filenames** below and they
appear on the site automatically. No HTML editing needed.

## What you're seeing right now

The site is already showing **real free stock photos** from Unsplash, loaded
straight from their CDN. Every one is under the [Unsplash
License](https://unsplash.com/license): free for commercial use, no attribution
required.

They work as stand-ins, in this order:

1. **Your file** — `images/hero-main.jpg` etc. Always wins if it exists.
2. **Stock photo** — loads only when your file is absent.
3. **Generated artwork** — a soft sage line-art scene, if the CDN is
   unreachable (offline, blocked network).

So you never have to remove anything. Drop your own photo in with the right
name and the stock one is simply never requested again.

If you ever want to see which filename belongs to which slot on the page
itself, open `js/main.js` and set `SHOW_SLOT_TAGS = true`. That prints the
filename in the corner of every image. It is off by default.

**Two things to decide before launch:**

- **Self-host before going live.** Hotlinking someone else's CDN is fine for
  building and previewing, but for a production site you want the images on
  your own server — faster, and nothing breaks if a photo is ever removed.
  Download each one and save it under the matching filename here.
- **The people in these photos are strangers.** Stock faces on an "our team"
  page read as inauthentic, and visitors notice. Replace `team-*`,
  `about-founder`, `testimonial-*` and `client-*` with real photos of real
  people before you launch.

To turn stock images off entirely and go back to generated artwork, open
`js/main.js` and set `USE_STOCK = false`.

---

## The look you're going for: warm clinical

Everything should feel like the reference mockup — a calm, premium wellness
brand that happens to be run by nurses. Not a hospital, not a spa.

**Look for**

- Bright, natural daylight — window light, not overhead fluorescents
- Warm neutrals: cream, beige, pale wood, soft green, white
- Shallow depth of field — subject sharp, background softly blurred
- Real hands and real technique, shot close and calm
- Plenty of empty space in the frame (the layout crops these)

**Avoid**

- Cold blue or grey-green hospital lighting
- Stock-model grins straight down the lens
- Busy backgrounds, clutter, visible branding or logos
- Heavy filters, HDR, or anything oversaturated
- Anything that looks like an emergency room

**The one trick that ties it together:** pick photos that are already in the
same temperature family. Ten warm photos beat twenty great-but-mismatched ones.
If a shot you love runs cold, nudge warmth up and saturation down slightly in
Preview, Photos, or Canva before saving it.

---

## Filenames and what to search

Search terms are written for Unsplash but work on Pexels and Pixabay too.

| Filename | Used on | Size | Search for |
|---|---|---|---|
| `hero-main.jpg` | Home hero — full-bleed background | **1800 × 1100 (landscape)** | `nurse scrubs stethoscope`, `healthcare professional`, `iv therapy home` — see the note below, this one has special rules |
| `pillar-personalized.jpg` | Home — 3 pillars | 800 × 600 (4:3) | `doctor writing notes`, `medical consultation form`, `clipboard patient` |
| `pillar-nurses.jpg` | Home — 3 pillars | 800 × 600 | `iv drip hand`, `nurse gloves patient arm`, `intravenous therapy` |
| `pillar-mobile.jpg` | Home — 3 pillars | 800 × 600 | `bright living room sofa`, `home interior neutral`, `minimal living space` |
| `service-hydration.jpg` | Home + Services | 800 × 600 | `iv bag`, `saline drip`, `intravenous fluid` |
| `service-myers.jpg` | Services | 800 × 600 | `medical vials tray`, `medicine ampoules`, `pharmacy vials` |
| `service-immunity.jpg` | Home + Services | 800 × 600 | `vitamin c`, `citrus supplements`, `immune vitamins` |
| `service-energy.jpg` | Services | 800 × 600 | `syringe preparation`, `vitamin injection`, `medical syringe vial` |
| `service-hangover.jpg` | Services | 800 × 600 | `resting on sofa`, `person relaxing couch blanket`, `tired morning` |
| `service-recovery.jpg` | Home + Services | 800 × 600 | `athlete resting`, `runner recovery`, `sports recovery stretching` |
| `service-beauty.jpg` | Services | 800 × 600 | `spa treatment room`, `skincare calm`, `wellness interior` |
| `service-migraine.jpg` | Services | 800 × 600 | `dim bedroom`, `resting in bed dark`, `headache relief` |
| `service-nad.jpg` | Services | 800 × 600 | `iv drip window light`, `infusion chair`, `slow drip` |
| `service-injections.jpg` | Services — add-ons | 900 × 675 | `medical tray supplies`, `vials lined up`, `sterile equipment` |
| `about-founder.jpg` | Home + About | 800 × 1000 | `nurse portrait professional`, `healthcare worker portrait` — vertical, one person |
| `about-standards.jpg` | About | 900 × 675 | `sterile medical supplies`, `gloves syringe tray`, `clean medical setup` |
| `about-team.jpg` | About — CTA | 900 × 675 | `medical team`, `healthcare workers group`, `nurses together` |
| `team-lead-nurse.jpg` | About — team | 700 × 700 | `nurse headshot`, `professional portrait woman` — square crop |
| `team-nurse-2.jpg` | About — team | 700 × 700 | `nurse headshot`, `healthcare portrait` |
| `team-medical-director.jpg` | About — team | 700 × 700 | `doctor portrait`, `physician headshot` |
| `location-shadyside.jpg` | Locations | 900 × 675 | `tree lined street`, `pittsburgh shadyside`, `brownstone neighborhood` |
| `location-squirrel-hill.jpg` | Locations | 900 × 675 | `quiet residential street`, `pittsburgh neighborhood`, `suburban homes trees` |
| `location-lawrenceville.jpg` | Locations | 900 × 675 | `row houses`, `pittsburgh lawrenceville`, `city storefronts street` |
| `location-oakland.jpg` | Locations | 900 × 675 | `university campus`, `pittsburgh oakland`, `college buildings` |
| `contact-nurse.jpg` | Contact | 900 × 675 | `nurse on phone`, `healthcare worker calling`, `receptionist medical` |
| `testimonial-1.jpg` | Home | 200 × 200 | `portrait smiling woman`, `casual headshot` |
| `testimonial-2.jpg` | Home | 200 × 200 | `portrait smiling man`, `casual headshot` |
| `testimonial-3.jpg` | Home | 200 × 200 | `portrait professional woman` |
| `client-1.jpg` … `client-4.jpg` | Home — social proof | 120 × 120 | `headshot` — any four faces, shown tiny and round |
| `og-cover.jpg` | Social share preview | 1200 × 630 | Reuse your hero shot, cropped wide with space around the centre |
| `apple-touch-icon.png` | iOS home screen | 180 × 180 | Your logo mark on a solid `#5F7345` square |

`favicon.svg` is already included and needs nothing from you.

**Start with these six** if you want the site presentable fast — they carry the
most visual weight: `hero-main`, `about-founder`, and the four `location-*`
shots. Everything else can stay on generated artwork meanwhile.

### `hero-main.jpg` deserves its own paragraph

It fills the entire top of the homepage behind a dark green overlay, so it
behaves differently from every other photo on the site:

- **Landscape, wide.** Roughly 1800 × 1100. A vertical photo will crop badly.
- **Keep the middle clear.** The headline and buttons sit dead centre. Pick a
  shot where the subject is off to one side, or where the centre is soft focus.
- **Mid-tone or darker wins.** The overlay darkens everything by about 85%, so
  a bright white clinical shot turns flat grey. Warm wood, greenery, scrubs
  against a soft background all hold up well.
- **Busy backgrounds vanish.** Detail gets lost under the overlay — simple,
  graphic compositions read far better than cluttered ones.

If a photo looks slightly too dark on its own, it is probably right for this
slot.

---

## Where to get them free

All allow commercial use, no attribution required:

- **Unsplash** — https://unsplash.com — best quality, strongest for portraits and interiors
- **Pexels** — https://www.pexels.com — better medical and healthcare coverage
- **Pixabay** — https://pixabay.com — worth a look when the other two come up short

For the four neighborhood shots, your own phone photos will almost certainly
beat stock. A local street on a bright day reads as genuine in a way that
generic city stock never does — and it's the one place visitors can tell.

---

## Before you upload each photo

1. **Crop** to roughly the ratio in the table so nothing important gets cut off.
2. **Resize** to about the listed pixel size. Don't upload 5000px camera files —
   they'll make the site crawl on phones.
3. **Compress** at https://squoosh.app — drag the file in, aim for under 200 KB.
4. **Name it exactly** as the table shows, lowercase, including `.jpg`.
5. Drop it in this folder and refresh the page.

Want smaller files? Squoosh can export WebP at roughly half the size. If you do
that, change the `src` in the HTML from `.jpg` to `.webp` to match.

## Using your own filenames

Prefer your own naming? Edit the `src` attribute on the matching `<img>` tag in
the HTML file named in the "Used on" column.
