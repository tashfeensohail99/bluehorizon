# Image assets

Drop real photography (or commissioned renders) here, then pass them to the
`Placeholder` component via its `src` prop to replace the labelled concept blocks.

## How to swap a concept block for a real photo

```astro
---
import heroTent from '@/assets/home/hero-tent.jpg';
---
<!-- before -->
<Placeholder tone="lake" ratio="16/10" caption="Tents nestled among the trees" />

<!-- after -->
<Placeholder src={heroTent} alt="Safari tent at golden hour among the trees"
             ratio="16/10" caption="Tents nestled among the trees" />
```

When `src` is provided, the component renders an **optimized, responsive image**
(via Astro's `astro:assets`) and drops the "Concept imagery" label automatically.
Everything else — ratio, rounded corners, caption — stays the same.

## Recommended specs

- **Format:** JPg/WEBP source (Astro outputs modern formats automatically). Avoid SVG for photos.
- **Hero / full-bleed:** ≥ 2400px wide, landscape.
- **Cards / tiles:** ≥ 1200px on the long edge.
- **Portrait (founder, suites):** 4:5, ≥ 1200px tall.
- Keep originals reasonably compressed (Astro re-optimizes, but smaller sources build faster).

## Honesty rule (see WEBSITE-PLAN.md §3.5, §13)

Until the flagship site is built, anything that isn't a real photo of the real
property must stay clearly labelled. If you use stock or renders, keep the
`caption` accurate (e.g. "Representative imagery" / "Concept render") and do not
present them as photographs of a completed site.

## Suggested folder structure

```
src/assets/
├── home/        hero, about-preview, pillars
├── experiences/ one per experience category
├── accommodation/ standard, deluxe, signature (+ amenities)
├── sustainability/
├── community/
├── founder/     portrait
├── future/      one per phase / region
├── gallery/     9–12 curated shots
└── journal/     one cover per post
```

## Image slots currently using concept placeholders

| Page | Slots | Suggested subject |
|------|-------|-------------------|
| Home | hero, about-preview, sustainability, community, founder | flagship vista, low-density tents, solar/site, local partners, founder |
| Experiences | 6 | accommodation, dining, adventure, wellness, events, culture |
| Accommodation | 3 tiers + amenities | Standard / Deluxe / Signature tents |
| Gallery | 9 | landscapes, interiors, dining, adventure, night sky |
| Founder | portrait (4:5) | Chaudhary Ameer |
| Community / Future / Journal | section + covers | partners, regions, post covers |
