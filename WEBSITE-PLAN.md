# Blue Horizon Glamping — Website Strategy & Build Plan

> **Status:** Pre-launch brand authority website (not yet a booking platform)
> **Source of truth:** *Blue Horizon Glamping* business plan (107 pp.) by Chaudhary Ameer
> **This document supersedes the first-draft website notes** and folds them into a complete, build-ready plan.
> **Brand promise / tagline:** *Where Luxury Meets the Wild*

---

## 1. Executive summary

Blue Horizon Glamping needs a website that makes the business look **real, credible, fundable, and Canadian-market-ready** before a single tent is pitched. At this stage the site is **not** a booking engine — it is a **pre-launch brand and authority platform** whose jobs are:

1. **Establish credibility** — look like a premium Canadian eco-luxury hospitality brand, not a campsite.
2. **Capture demand** — build a **waitlist** of future guests and a **partner/land-collaboration pipeline**.
3. **Support the business narrative** — reinforce the investment/immigration story *without* using language that creates legal or credibility risk.
4. **Be booking-ready** — architected so a reservation system, CRM, and OTA links can be added later with no rebuild.

This plan covers: content corrections that **must** be fixed before publishing, a claims/governance policy, the sitemap and page-by-page blueprint, a concrete brand & design system, the recommended tech stack, SEO, compliance (incl. Canadian anti-spam and anti-greenwashing law), photography ethics, a phased build roadmap, and a launch checklist.

---

## 2. Critical content corrections (MUST fix before publishing)

Every one of these was verified against the actual PDF. The first five confirm your findings; the rest are **additional** inconsistencies I found that will hurt credibility if they reach the public site or an investor.

| # | Issue | Where in the plan | What's wrong | Website fix |
|---|-------|-------------------|--------------|-------------|
| 1 | **Car-detailing text under "Outdoor Adventure Activities"** | Services, p.13 | Literally reads *"Comprehensive deep cleaning solutions… exterior polishing, waxing, tire shine and interior detailing… showroom finish… paint protection."* Copied from a car-detailing business. | Replace with guided hiking, kayaking, fishing, wildlife observation, stargazing (see §9). **Never publish the original.** |
| 2 | **Stray "Upholstery & Fabric Treatment" heading** | Services, p.13 | A car-detailing service name sits above a description that is actually about *yoga, meditation, bonfire evenings*. | Rename to **"Wellness & Relaxation"** and keep the wellness description (see §9). |
| 3 | **4 P's: "Place" and "Price" are swapped** | Marketing, p.70 | "Place" describes premium/seasonal *pricing*; "Price" describes the *location* (BC/Alberta). | Correct silently on the site — Place = location, Price = pricing. |
| 4 | **"Profitable by Year 2" contradicts the P&L** | Exec summary p.7 vs. Annual P&L p.102 | Base-case Year 2 net profit is **−$1,804** (a loss). First profit is **Year 3 (+$47,839)**. Year 2 is only positive in the *best-case* scenario (+$24,332). | Keep hard numbers in an investor-only section. Public copy: *"built for sustainable, long-term profitability"* — no year named. Recommend revising the doc to *"approaching break-even by Year 2, profitable from Year 3."* |
| 5 | **Three different nightly price ranges** | p.40/44 vs p.75 vs p.96 | CAD **400–600** (positioning), CAD **250–550** (pricing strategy), CAD **250–350** (feasibility). | **Publish no fixed prices.** Use *"premium seasonal packages"* with three tiers — **Standard / Deluxe / Signature Suite** (the plan's own model, p.75). |
| 6 | **"Requires no specialized licensing" — and it contradicts itself** | Exec summary p.7 & feasibility p.96 vs. cost table p.99 | Claims *"no specialized licensing"* / *"without licensing,"* yet the budget includes **CAD 8,000 for Licenses, Permits & Insurance** (business registration, municipal permits, zoning, environmental clearance). | Public copy: *"Designed to operate in full compliance with Canadian tourism, safety, environmental, and municipal requirements."* Drop "no licensing" entirely. |
| 7 | **Staffing numbers disagree** | p.7 / p.14 / p.85 / p.92 / p.96 | Full-time staff stated as **8–10** (exec summary, economy section), **6–8** (goals, feasibility), and **10–15 direct + 20–25 indirect** (CSR). | Standardize: *"8–10 full-time roles plus 6–8 seasonal positions at peak; 10–15 direct roles per site as we scale."* Pick one and use it everywhere. |
| 8 | **Tent count varies** | p.46 vs p.96/97 | "10–15 tents" (operational plan) vs "10 tents/units" (feasibility & financials). | Use **"10–15 low-density luxury tents"** for the flagship; keep it consistent. |
| 9 | **Occupancy target varies** | p.14 vs p.96 | "70% annual occupancy" (goals) vs "60–70% occupancy" (feasibility). | Public site shouldn't publish occupancy at all; investor section: use one figure (recommend **60–70%**, the more conservative). |
| 10 | **Carbon-neutral date is inconsistent** | p.44 vs p.91/95 | "carbon-neutral within five years" vs "carbon neutrality by 2030" vs "offset 100% of emissions by 2030." | State **one** goal, framed as forward-looking (see greenwashing rule in §3): *"We are designing toward carbon-neutral operations by 2030."* |
| 11 | **Market figures are in USD for Canadian markets** | Industry analysis, throughout | "USD 147.5M" Canadian glamping market, "USD 90.09B" Canadian tourism (Mordor Intelligence reports in USD). Reads oddly on a Canadian site. | On the rare public stat, convert to CAD or label the source/currency. Keep most market data in the investor section, lightly on the public site. |

> **Recommendation:** Also correct items 7–11 **in the business-plan PDF itself** before it goes to any investor or immigration reviewer — a careful reader will spot them, and they undercut the "operationally realistic" impression.

---

## 3. Content governance & claims policy

The website's credibility depends on disciplined language. This policy applies to **every page**.

### 3.1 Words / claims to AVOID
`cheap` · `budget` · `no license required` · `guaranteed profit` · `profitable by Year 2` (publicly) · `immigration business` · `C11` · `visa` · `easy approval` · fixed nightly prices · unsubstantiated absolutes like "100% sustainable," "zero impact," bare "carbon neutral / eco-friendly."

### 3.2 Words / claims to USE
`premium` · `eco-conscious` · `responsible tourism` · `regional economic contribution` · `local partnerships` · `guest experience` · `sustainable hospitality` · `future-ready outdoor accommodation` · `accessible luxury`.

### 3.3 Two Canadian legal rules that shape our copy
- **Anti-greenwashing (Competition Act, amended June 2024 / Bill C-59):** environmental claims must be **substantiated**. Frame sustainability as **goals and design intent** ("we are building toward…", "designed to…"), not present-tense absolutes, and only state specifics we can back up. This protects the brand from "greenwashing" enforcement and reads as more honest.
- **Anti-spam (CASL):** every newsletter/marketing email needs **express consent, sender identification, and a working unsubscribe.** Our waitlist/newsletter forms must use clear opt-in language (double opt-in recommended).

### 3.4 Sourcing rule
Any statistic on the public site gets a source (e.g., *Destination Canada, 2024*) or gets cut. Vague big numbers without attribution read as filler.

### 3.5 Imagery honesty rule
Pre-launch, we have no real property photos. All conceptual visuals must be labelled (**"Representative imagery"** / **"Concept render"**). Never imply stock or AI/3D renders are the built site — this matters for guest trust, investor credibility, **and** Canadian advertising law. (See §13.)

---

## 4. Website goals & success metrics

| Goal | Primary metric | Secondary metrics |
|------|----------------|-------------------|
| Build a future-guest audience | **Waitlist sign-ups** (count + visit→signup rate) | Newsletter opens, repeat visits |
| Generate partnerships / land deals | **Partner-inquiry submissions** | Quality of inquiries, response time |
| Establish authority & SEO | **Organic sessions + keyword rankings** | Avg. engagement time, scroll depth on key pages |
| Credibility for investors/immigration | Time on About/Founder, investor-section views | Bounce rate on homepage |

Primary pre-launch conversion is the **waitlist**, *not* "Book Now."

---

## 5. Audience & positioning

**Positioning statement (public):**
> Blue Horizon Glamping is a premium eco-luxury outdoor hospitality brand offering travellers the comfort of boutique accommodation while connecting them with Canada's natural beauty, local culture, and sustainable tourism values.

**The "accessible luxury" gap** (the brand's core wedge): between basic campgrounds / Parks Canada oTENTik and ultra-premium wilderness lodges (e.g., Clayoquot at CAD 2,000–3,500/night). Blue Horizon sits in the middle with curated adventure, wellness, and culture.

**Primary audiences:** luxury & domestic leisure travellers · adventure enthusiasts · couples/honeymooners · corporate & wellness groups · eco-conscious travellers · international tourists (US, Europe, Asia).
**Secondary (B2B):** landowners, tourism boards, OTAs, Indigenous & artisan partners, potential investors/franchise partners.

**Tagline options** (primary in bold): **"Where Luxury Meets the Wild"** · "Comfort Beneath the Canadian Sky" · "Eco-Luxury Stays Inspired by Nature."

---

## 6. Brand & design system

The look should read **boutique-hotel editorial**, not outdoor-gear retailer. Calm, spacious, cinematic.

### 6.1 Colour palette
| Token | Hex | Use |
|-------|-----|-----|
| Horizon Navy | `#0E2A3B` | Headers, footer, dark sections |
| Twilight Blue | `#2C6E8F` | Primary accent, links |
| Lake Teal | `#3E8E9E` | Secondary accent, highlights |
| Pine | `#243B2E` | Nature/sustainability sections |
| Bonfire (CTA) | `#C8742B` | Buttons, calls-to-action (warm contrast) |
| Warm Canvas | `#E8DFD2` | Soft section backgrounds |
| Mist | `#F7F4EF` | Page background |
| Charcoal | `#1A1F23` | Body text |

A blue→warm contrast (cool horizon + ember CTA) signals "wild night, warm comfort" — straight from the brand promise.

### 6.2 Typography
- **Display / headings:** an elegant high-contrast serif — **Fraunces** (recommended) or Cormorant Garamond.
- **Body / UI:** a clean humanist sans — **Inter** (recommended) or Mulish / Outfit.
- Generous line-height, large type, lots of whitespace.

### 6.3 Imagery & motion
- Cinematic wide landscapes (mountains, lakes, forests, aurora) + warm tent interiors (string lights, linens) + candid adventure/wellness, golden-hour, **low-density/solitude**, muted natural grade.
- Subtle motion only: slow hero ken-burns, fade/slide-in on scroll, gentle parallax. **Respect `prefers-reduced-motion`.** Performance and accessibility over flash.

### 6.4 Logo direction (if not finalized)
Wordmark in Fraunces + a simple mark suggesting a horizon line / sun-over-water / tent silhouette. Deliver SVG (light + dark), favicon, and social avatar.

---

## 7. Sitemap & information architecture

**Main navigation**
```
Home
About            (story, mission/vision, values, key success factors)
Experiences      (the 6 corrected categories + sample packages)
Accommodation    (tiers: Standard / Deluxe / Signature Suite, amenities)
Sustainability   (practices framed as goals + measurement)
Community Impact  (jobs, local sourcing, Indigenous & artisan partnerships)
Founder          (Chaudhary Ameer)
Future Locations  (phased BC/AB → ON/NS/QC vision map)
Journal          (SEO blog — phase 2)
Contact / Partner With Us
[ Join the Waitlist ]   ← persistent primary CTA button
```

**Utility / footer**
```
Gallery · FAQ · Privacy Policy · Terms · Accessibility Statement · Cookie preferences
Newsletter signup · Social links · (future) EN | FR toggle
```

**Gated / later**
```
Book Now (phase 3) · Corporate Retreats · Investor / Business Profile (password-protected)
```

**What I added beyond the first draft:** Gallery, FAQ, Journal/blog, legal pages (Privacy/Terms/Accessibility), a dedicated **waitlist** capture, newsletter, cookie consent, and a bilingual EN/FR roadmap — all needed for a credible, compliant Canadian site.

---

## 8. Page-by-page blueprint

### 8.1 Home (section order)
1. **Hero** — full-bleed landscape, slow zoom.
   - Eyebrow: *Eco-Luxury Glamping · British Columbia & Alberta*
   - H1: **Where Luxury Meets the Wild**
   - Sub: *Blue Horizon Glamping blends boutique comfort, guided adventure, and sustainable hospitality into unforgettable nature-based stays across Canada's most inspiring landscapes.*
   - Primary CTA **Join the Waitlist** · Secondary **Explore the Experience** · text-link **Partner With Us**
2. **Brand promise — three pillars:** Luxury in Nature · Adventure & Wellness · Sustainable Hospitality.
3. **About preview** — 2–3 sentences + "Our Story" link.
4. **Experiences preview** — 6 cards (the corrected set).
5. **Accommodation preview** — the three tiers, no prices.
6. **Sustainability preview** — solar, water conservation, local sourcing, low-impact build, waste reduction (as goals).
7. **Community impact preview** — local jobs, farmers, artisans, Indigenous/cultural partnerships.
8. **Founder preview** — Chaudhary Ameer, credibility in tourism/finance/operations.
9. **Social proof / trust strip** — "Designed to comply with Canadian tourism, safety & environmental standards"; future press/partner logos.
10. **Waitlist CTA band** — *"Be among the first to experience Blue Horizon."*
11. **Footer** — nav, newsletter, legal, social.

### 8.2 About
Story → Mission & Vision (verbatim-quality from p.11) → Values (5, from p.12) → Key success factors → soft close. No financial claims.

### 8.3 Experiences
Intro + the **6 corrected categories** (§9), each with a short evocative paragraph and an image. Add sample packages: *Stay & Explore*, *Romantic Escape*, *Adventure Weekend*, *Corporate Retreat* — described, not priced.

### 8.4 Accommodation
Three tiers — **Standard / Deluxe / Signature Suite** — described by experience and amenities (private en-suite bathroom, premium bedding, climate control, private deck/views on higher tiers). Amenities grid. "Pricing on request / join waitlist for launch rates."

### 8.5 Sustainability
Framed as **design intent and goals** (greenwashing-safe): renewable energy (solar + storage), water conservation (rainwater harvesting, low-flow), waste reduction (compost/recycling), low-impact materials (reclaimed wood, bamboo, canvas), and a future **Sustainability Dashboard**. Carbon-neutral **goal by 2030**. Only specifics we can substantiate.

### 8.6 Community Impact
Local hiring, ≥70% local procurement goal, farm-to-table, artisan décor, **Indigenous collaboration with fair profit-sharing & cultural consent**, rural economic revitalization. This is a credibility centerpiece for the Canadian narrative — keep it concrete and respectful.

### 8.7 Founder — Chaudhary Ameer
Education (BSc Accounting & Finance, University of Essex) · experience (international tourism operations; aquaculture sustainability; aviation services) · leadership philosophy · his hands-on role and relocation to Canada. Emphasize **tourism + finance + sustainability**; don't overstate the brand-new aviation venture.

### 8.8 Future Locations
Phased vision as a story/map: **Phase 1** flagship BC/AB (Yr 1–2) → **Phase 2** ON/NS/QC (Yr 3–5) → **Phase 3** national 5–7 provinces (Yr 6–10). Aspirational, clearly labelled as plans.

### 8.9 Contact / Partner With Us
Two clear paths: **(a) Future guests** → join waitlist / general inquiry; **(b) Partners** → land collaboration, tourism alliances, suppliers, investors. CASL-compliant consent checkbox. Email, social, response-time expectation.

### 8.10 FAQ (new)
What is glamping? · What's included? · Seasons / is it year-round? · Getting there · Accessibility · Pets · Wi-Fi/connectivity · Sustainability practices · How do I book / when does booking open? · Group & corporate.

### 8.11 Gallery (new)
Curated grid of (clearly labelled) concept/representative imagery — landscapes, tent interiors, experiences. Lightbox, lazy-loaded, optimized.

### 8.12 Journal / Blog (new, phase 2)
SEO engine. First posts: *"Glamping in British Columbia: a first-timer's guide," "What to pack for a luxury Alberta glamping trip," "Why eco-luxury is the future of Canadian travel," "Winter glamping in Canada,"* "*Indigenous experiences in [region].*"

### 8.13 Legal (new)
Privacy Policy (PIPEDA), Terms, Accessibility Statement (WCAG/AODA), Cookie preferences.

---

## 9. Corrected services & experiences (clean copy)

1. **Luxury Glamping Accommodation** — Spacious, elegantly furnished safari-style tents with private en-suite bathrooms, premium bedding, climate control, and curated interiors — a boutique stay immersed in nature.
2. **Gourmet Farm-to-Table Dining** — Seasonal menus from locally sourced Canadian ingredients, with private dining and group options.
3. **Outdoor Adventure Activities** — Guided hiking, kayaking, fishing, wildlife observation, and stargazing with trained local guides. *(Replaces the car-detailing text.)*
4. **Wellness & Relaxation** — Yoga, meditation, bonfire evenings, spa-style treatments, and quiet nature-based retreats. *(Replaces "Upholstery & Fabric Treatment.")*
5. **Events & Group Packages** — Corporate retreats, small weddings, wellness camps, and family getaways.
6. **Cultural & Local Experiences** — Indigenous-led storytelling, artisan workshops, regional food experiences, and community-led activities.

---

## 10. Pre-launch conversion strategy

Because there's nothing to book yet, the site converts attention into a **list**:

- **Waitlist (primary):** *"Be first to book — join the list for launch dates and founding-guest offers."* Capture email + region interest + audience type (couple / family / corporate). Double opt-in (CASL).
- **Partner inquiry (B2B):** dedicated form for land/tourism/supplier/investor leads.
- **Newsletter:** seasonal brand storytelling to keep the list warm until launch.
- **Soft incentive:** "Founding guests" perk (early access / launch-rate priority) — described, not a discounted price.

---

## 11. SEO & content strategy

- **Primary keywords:** luxury glamping Canada · glamping British Columbia · glamping Alberta · eco glamping Canada · safari tents Canada · luxury camping Okanagan / Banff · sustainable glamping · couples / corporate-retreat glamping · winter glamping Canada.
- **On every page:** unique `<title>` + meta description, Open Graph/Twitter cards, one `<h1>`, descriptive alt text, clean slugs.
- **Structured data (schema.org):** `Organization`, `LodgingBusiness`/`Resort`, `FAQPage`, `BreadcrumbList`.
- **Technical:** `sitemap.xml`, `robots.txt`, fast Core Web Vitals, image optimization, mobile-first.
- **Content engine:** the Journal (§8.12) targets long-tail terms and feeds social.

---

## 12. Booking-readiness architecture

Build now so booking drops in later with no rebuild:
- Reserve a **`/book`** route and design **tier cards** now (Standard/Deluxe/Signature) that later become bookable units.
- Keep accommodation data **structured** (a content collection) so it can map to a booking engine.
- Plan to integrate a hospitality booking platform later — **Checkfront, Lodgify, Cloudbeds, or NewBook** — via embed or API, plus OTA listings (Airbnb/Expedia/Booking.com) and a CRM. Capture consented emails now so there's an audience on day one.

---

## 13. Photography & visual content plan

Pre-launch reality: no real photos. Options, in order of credibility:
1. **Commissioned 3D renders** of the actual tent/site design — labelled "concept render." Best for an authentic, ownable look.
2. **Licensed premium stock** of Canadian wilderness + luxury glamping — labelled "representative imagery."
3. **AI-assisted concept art** — only if clearly labelled and on-brand; use sparingly.

**Rule:** never present any of these as the finished property. Maintain a consistent muted, golden-hour grade across whatever sources we mix so the site feels cohesive.

---

## 14. Tech stack & architecture (recommendation)

**Recommended: Astro + Tailwind CSS.**
- Why: content/marketing-first, ships almost no JS → fast Core Web Vitals and strong SEO; first-class image optimization; interactive "islands" (React/Svelte) only where needed (forms, gallery, future booking). Ideal for a beautiful, image-heavy pre-launch site.
- **Content:** Markdown/MDX collections, or a light headless CMS (**Keystatic / Sanity**) so non-developers can edit copy.
- **Forms/waitlist:** serverless function + **Resend**, or an ESP (**Brevo / Mailchimp / ConvertKit**) with CASL-compliant double opt-in.
- **Hosting:** Vercel / Netlify / Cloudflare Pages. **Domain + email:** Google Workspace.

**Alternative: Next.js (App Router) + Tailwind** — choose this if you want the site to grow quickly into a full app/portal (accounts, booking, dashboards). Slightly heavier for a brochure site.

---

## 15. Compliance, legal & accessibility

| Area | Requirement | Action |
|------|-------------|--------|
| Privacy (PIPEDA) | Lawful collection/use of emails & inquiries | Privacy Policy + consent on forms |
| Anti-spam (CASL) | Consent + ID + unsubscribe on commercial email | Double opt-in, clear sender, unsubscribe |
| Anti-greenwashing (Competition Act, 2024) | Environmental claims must be substantiated | Frame sustainability as goals; back up specifics (§3.3) |
| Accessibility (WCAG 2.1 AA / AODA) | Usable by assistive tech | Contrast, alt text, keyboard nav, focus states, reduced-motion |
| Cookies | Consent for analytics/marketing cookies | Cookie banner + preferences |
| Bilingual (roadmap) | Credibility + Quebec expansion | Architect for EN/FR; add FR in phase 3 |
| Advertising accuracy | No misleading claims | Honest imagery labels; no fixed-price/"no licensing"/"guaranteed" claims |

---

## 16. Analytics & measurement

- **GA4** (or privacy-friendly **Plausible**) behind cookie consent.
- Track: waitlist sign-ups, partner inquiries, newsletter opt-ins, scroll depth on Home/About/Founder, outbound social clicks.
- Search Console for keyword/indexing health.
- Review monthly against the §4 KPIs.

---

## 17. Build roadmap (phased)

**Phase 0 — Foundations (decisions & assets)**
Confirm tech stack · brand assets (logo, palette, fonts) · domain + email + hosting · photography approach · finalize corrected copy (§2, §9).

**Phase 1 — MVP launch (the credible core)**
Home · About · Experiences · Accommodation · Sustainability · Contact/Partner + **Waitlist** · legal pages · SEO baseline · analytics + consent. → **Ship.**

**Phase 2 — Authority & depth**
Community Impact · Founder · Future Locations · Gallery · FAQ · **Journal** (first 3–5 posts) · newsletter automation.

**Phase 3 — Conversion & scale**
Booking-readiness (`/book` + engine) · CRM/ESP integration · **EN/FR** bilingual · gated Investor/Press section · Corporate Retreats landing page.

---

## 18. Launch checklist (before going live)

- [ ] Corrected services, 4 P's, claims, and prices verified on every page (§2)
- [ ] No banned words/claims anywhere (§3.1); sustainability framed as goals (§3.3)
- [ ] Imagery labelled "concept/representative" (§13)
- [ ] Waitlist + partner forms tested, with CASL consent + unsubscribe
- [ ] Privacy, Terms, Accessibility pages live; cookie consent working
- [ ] Per-page titles/meta/OG images; `sitemap.xml`, `robots.txt`, favicon
- [ ] Lighthouse: Performance, Accessibility, SEO all strong (mobile + desktop)
- [ ] 404 page, broken-link check, proofread pass
- [ ] Analytics + Search Console connected; social profiles linked
- [ ] Domain SSL, professional email (e.g., hello@bluehorizonglamping.ca)

---

## 19. Open decisions (what I need from you)

1. **Start building?** — I recommend building the **Phase 1 MVP** next.
2. **Tech stack** — Astro (recommended) vs. Next.js (if you want a fuller app sooner).
3. **Photography** — commissioned renders / licensed stock / AI concept (or a mix)?
4. **Domain & brand assets** — is there a domain, logo, or colour preference already, or should I propose a full identity?
5. **Source-doc fixes** — want me to also produce a clean correction list to fix the PDF itself (items 7–11)?
```
