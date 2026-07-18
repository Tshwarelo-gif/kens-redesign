# Ken's Driving School — Redesign

React + Tailwind CSS redesign of kensdrivingschool.co.za, built for the
Company Project brief.

## Run it

```
npm install
npm run dev
```

## What changed, and why

See `UX-AUDIT.md` (or the accompanying Word doc) for the full evaluation.
In short, the original site had four core problems this redesign fixes:

1. **No visible pricing** — visitors had to submit a form to find out what
   a lesson costs. Fixed with a transparent pricing section (`Pricing.jsx`).
2. **Inconsistent contact details** — different pages listed different
   names and numbers. Fixed by pulling every contact detail from a single
   source of truth (`src/data.js`) used across the header, hero, contact
   section, and footer.
3. **A sprawl of near-duplicate suburb pages** with no navigation between
   them. Fixed by consolidating all service areas into one grouped section
   (`ServiceAreas.jsx`).
4. **No visual hierarchy on the homepage.** Fixed with a single-page
   structure: hero, trust stats, a "learner's journey" road map, pricing,
   coverage, trust facts, and one clear contact CTA.

## Notes on content

- Pricing figures are illustrative placeholders, flagged as such in the UI,
  pending real numbers from the business.
- No fabricated testimonials — the "Why Ken's" section links out to real
  Facebook/Google reviews rather than inventing quotes.
- Phone: 011 900 7005 (office) · WhatsApp: 074 148 6288 · these should be
  confirmed as the canonical numbers before this goes live — they were the
  most consistently used numbers across the original site's pages.

## Stack

Vite, React 19, Tailwind CSS 3. Fonts: Oswald (display), Work Sans (body),
IBM Plex Mono (data/price/phone figures) — chosen for a road-signage feel
without leaning on literal stop-sign red or clip-art.
