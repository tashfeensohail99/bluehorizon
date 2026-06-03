# Image sourcing guide — authentic BC & Alberta imagery

This is where to get real, **location-accurate** photography of the regions Blue
Horizon will operate in, how the licensing works, and how to drop images into the
site. The honesty rule still applies: until the flagship site exists, label
regional photos as *representative* — don't present them as the built property
(see `WEBSITE-PLAN.md` §3.5 / §13).

---

## Already wired in

**22 real, free-licence photos** (Unsplash) are live across the site — in both
English and French — in `src/assets/regions/`. They're verified BC/Alberta /
Canadian scenes, auto-optimized to WebP at build, and labelled "representative."

| Area | Images |
|------|--------|
| Home "Our story" | Moraine Lake sunrise |
| Experiences (6) | glamping tent · dining · kayak · yoga · hiking · artisan |
| Accommodation / Book tiers (3) | cozy interior · tent-with-view · luxury interior |
| Gallery (9) | Rockies vista · Moraine Lake ×2 · forested lake · stargazing · aurora · bonfire · forest trail · Okanagan |
| Sustainability | eco cabin in forest |
| Community Impact | farmers-market produce |
| Future Locations (3) | Rockies · Ontario lake dock · Atlantic coast |
| Journal (4 covers) | mapped by post theme |

Driven from shared data (`src/data/experiences.ts`, `accommodation.ts`) so one
change updates the homepage and both languages at once.

**Still on placeholders (intentional):**
- **Homepage hero** — the animated aurora (pure vector) is kept by choice.
- **Founder portrait** (About, Founder, home preview) — needs a *real* photo of
  Chaudhary Ameer, not stock. Add it to `src/assets/` and pass `src=` to the
  `<Placeholder>` in those three spots.

---

## Where to get more — ranked for this project

### 1. Unsplash · Pexels · Pixabay  — *fastest, free, no attribution*
Best for launching now. **Free for commercial use, no attribution required**, and
you can download and self-host freely.
- Unsplash: <https://unsplash.com/s/photos/banff>, `/moraine-lake`, `/okanagan`, `/jasper`, `/vancouver-island`
- Pexels: <https://www.pexels.com/search/banff/>
- Pixabay: <https://pixabay.com/images/search/alberta/>

### 2. Destination BC — BC Content Hub  — *official, authentic, free*
Purpose-built for businesses **promoting BC tourism** (exactly our case). Free
images/video; requires a free account. Use is permitted on tourism-promoting
websites; **not** for merchandising/resale or non-partner guidebooks.
- <https://www.bccontenthub.com> · info: <https://www.destinationbc.ca/what-we-do/bcs-destination-brand/tools-and-image-bank/>

### 3. Travel Alberta — Multimedia Library  — *official Alberta imagery, free*
World-wide, non-exclusive licence for promotional websites that promote Alberta as
a destination; crediting encouraged, not required. **Note the terms:** assets are
licensed per-project and their TOS discourages permanent third-party storage —
read the agreement before relying on it for a long-lived site.
- <https://multimedia.travelalberta.com> · register: <https://travelalberta.netx.net>

### 4. Paid stock — *premium / exclusive specific shots*
Adobe Stock, Getty Images, Shutterstock, Stocksy — when you need a very specific
or more exclusive image. Standard licences cover web use.

### 5. Commissioned — *the real goal*
Once the flagship site is built: hire a local landscape/hospitality photographer
for **actual photos of the actual property**. This replaces every "representative"
label and is the strongest asset for credibility, investors, and bookings.

---

## What to search for, per slot

| Page / slot | Search terms |
|-------------|-------------|
| Home hero (if you ever want a photo) | "Moraine Lake sunrise", "Banff valley", "Lake Louise dawn" |
| Accommodation tiers | "luxury safari tent", "glamping tent interior", "canvas tent forest" |
| Experiences — dining | "farm to table Canada", "Okanagan vineyard", "outdoor dining mountains" |
| Experiences — adventure | "kayak mountain lake", "hiking Banff", "canoe Moraine Lake" |
| Experiences — wellness | "yoga deck nature", "campfire night", "hot tub mountains" |
| Sustainability | "solar panel cabin", "forest cabin eco", "wood cabin trees" |
| Founder | a real professional portrait of Chaudhary Ameer |
| Future locations | "Muskoka Ontario", "Cabot Trail Nova Scotia", "Laurentians Quebec" |
| Gallery / aurora | "northern lights Canada", "starry sky mountains", "aurora Yukon" |

> Make sure the place matches the label. A generic mountain is fine as
> "Canadian Rockies"; only call it "Banff" / "Okanagan" if it actually is.

---

## How to add an image

1. Drop the file in a subfolder of `src/assets/` (e.g. `src/assets/experiences/`).
2. Import it and pass it to `Placeholder`:

```astro
---
import dining from '@/assets/experiences/dining.jpg';
---
<Placeholder src={dining} alt="Farm-to-table dinner outdoors" ratio="16/10"
             caption="Okanagan farm-to-table — representative" />
```

The component renders an **optimized, responsive image** and drops the concept
label automatically. Ratio, rounded corners, and caption stay the same.
Full slot manifest: `src/assets/README.md`.
