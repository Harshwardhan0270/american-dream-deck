# American Dream — Interactive Sales Deck

A world-class, fully interactive browser-based sales deck for **American Dream** (East Rutherford, NJ) — the 2nd largest mall in the Western Hemisphere and the largest indoor entertainment complex in the Americas.

**Live Demo:** [Deploy to Vercel/Netlify — see below]

---

## What This Is

A purpose-built interactive sales tool designed to replace fragmented pitch decks, YouTube videos, and static PDFs. Built for the commercial team to use on live sales calls or send as a standalone link to prospective tenants, sponsors, and event partners.

**Primary audiences:**
- Prospective retail tenants (luxury flagships, mid-tier, pop-ups)
- Corporate sponsors and brand partners
- Event promoters, producers, and venue bookers

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | React 18 + Vite 8 | Fast HMR, optimized builds, modern DX |
| Animations | Framer Motion | Cinematic scroll reveals, layout animations |
| Styling | Tailwind CSS v4 | Utility-first, zero-runtime CSS |
| Icons | Lucide React | Clean, consistent icon set |
| Typography | Playfair Display + Inter | Luxury editorial feel |
| Deployment | Vercel / Netlify | Zero-config, instant CDN |

---

## Project Structure

```
src/
├── data/
│   └── content.js          # All property data, stats, copy — single source of truth
├── hooks/
│   └── useScrollSection.js # Scroll tracking, IntersectionObserver, count-up animations
├── components/
│   └── Navigation.jsx      # Fixed nav bar + side dots + full-screen mobile menu
└── sections/
    ├── HeroSection.jsx      # Cinematic opening with YouTube background + particle field
    ├── WhySection.jsx       # Location, demographics, key stats
    ├── RetailSection.jsx    # Retail environment, tenant ticker, leasing CTA
    ├── LuxurySection.jsx    # Luxury wing, brand marquee, performance data
    ├── DiningSection.jsx    # F&B concepts, revenue data
    ├── AttractionsSection.jsx # Interactive 6-attraction selector
    ├── EventsSection.jsx    # Events platform, venue specs (PAC + Expo)
    ├── LeasingSection.jsx   # 4 leasing paths with tailored pitches
    ├── SponsorshipSection.jsx # 3-tier sponsorship model, past partners
    ├── ContactSection.jsx   # Inquiry form with type selector
    └── FooterSection.jsx    # Links, contact info, legal
```

---

## Setup & Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# → http://localhost:5173

# Production build
npm run build

# Preview production build
npm run preview
```

**Requirements:** Node.js 18+

---

## Deployment

### Vercel (recommended)
```bash
npm install -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Drag the dist/ folder to app.netlify.com/drop
```

### GitHub Pages
Add to `vite.config.js`:
```js
base: '/american-dream-deck/'
```
Then:
```bash
npm run build
# Push dist/ to gh-pages branch
```

---

## Design Decisions

**Subject: American Dream (East Rutherford, NJ)**
Chosen for its unique story — the only property in North America that combines a luxury retail wing, 6 world-class indoor attractions (including the only year-round indoor ski resort in the US), a performing arts center, and 100+ dining concepts. The narrative writes itself.

**Visual Direction**
- Obsidian black (`#0A0A0A`) base — luxury, cinematic, confident
- Gold (`#C9A84C`) as the single accent — premium, aspirational
- Playfair Display for headlines — editorial authority
- Inter for body — clean, modern readability
- Inspired by: Apple.com structure, Hermès restraint, Disney energy

**Architecture**
- All content lives in `src/data/content.js` — swap property data without touching components
- Each section is a self-contained module — add/remove/reorder without breaking anything
- `useInView` hook drives all scroll-triggered animations — no layout jank
- Non-linear navigation via fixed side dots + top nav — viewer controls their journey

**Performance**
- Lazy IntersectionObserver animations (no scroll listeners)
- CSS-only particle canvas (no heavy libraries)
- Framer Motion tree-shaken to only used features
- Fonts preloaded via Google Fonts with `display=swap`

---

## AI Tools Used

- **Claude (Anthropic)** — Architecture planning, component generation, copy writing
- **Framer Motion** — Animation patterns and scroll-trigger logic
- **Tailwind CSS v4** — Utility class generation and theme configuration

---

## What I'd Improve With More Time

1. **Real video assets** — Replace YouTube embed with self-hosted, optimized video (WebM + MP4) for the hero
2. **3D property map** — Interactive Three.js floor plan showing available spaces
3. **Tenant portal** — Password-protected deep-link for specific prospects with pre-filled inquiry context
4. **Analytics** — Track section engagement, CTA clicks, and time-on-section for the sales team
5. **CMS integration** — Connect `content.js` to a headless CMS (Sanity/Contentful) so the commercial team can update stats without a developer
6. **Micro-interactions** — Cursor follower, magnetic buttons, scroll-linked parallax on images
7. **PDF export** — One-click "Download as PDF" for offline sharing
8. **A/B testing** — Different hero messages for different prospect types (tenant vs. sponsor vs. event)
