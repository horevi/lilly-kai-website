# Lilly Kai Wellness Center — Project Context

## What This Is
A complete luxury wellness sanctuary website for **Lilly Kai Wellness Center**,
located on the island of Koh Phangan, Thailand.
Built with Next.js 14. Do NOT rebuild from scratch — only make the specific changes requested.

---

## Tech Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Framer Motion (animations)
- Lucide React (icons)
- Google Fonts: Cormorant Garamond (headings) + Jost (body)

---

## Project Location
All source files are in this directory.
Images go in: `/public/images/`

---

## Pages
| Route | Description |
|---|---|
| `/` | Home — hero, vision, treatments preview, founders, testimonials |
| `/about` | Founders Ofri Bass + Wan, philosophy, Thai culture |
| `/treatments` | All treatments in 3 categories with prices in THB |
| `/retreats` | Multi-day healing retreat packages |
| `/book` | 3-step booking flow |
| `/shop` | Coming soon page |
| `/contact` | WhatsApp, social, map, contact form |

---

## Brand Identity

### Tagline
"Ancient Wisdom. Modern Wellness. Rooted in Thailand."

### Core Message
"Healing With Respect. Beauty With Meaning. Wellness With Heart."

### Founders
- **Ofri Bass** — Chinese Medicine practitioner, cosmetic acupuncture expert, 15+ years experience. Israeli.
- **Wan** — Thai businesswoman, deep roots in Thai herbal medicine traditions.

### Brand Feel
Luxury, calm, feminine, healing. NOT a medical clinic. NOT a tourist spa.
Inspired by: SHA Wellness Clinic, Aman Wellness, COMO Shambhala.

---

## Brand Colors (CSS Variables)
```
--color-primary: #C4A882        (warm gold/sand)
--color-primary-dark: #9E7B55   (deep caramel)
--color-secondary: #7A9E8E      (sage green)
--color-secondary-dark: #4A7A68 (deep sage)
--color-accent: #E8D5B7         (light cream)
--color-dark: #2C2420           (deep warm brown)
--color-text: #3D3530           (warm charcoal)
--color-white: #FDFAF6          (warm off-white)
--color-lotus: #E8C4C4          (soft dusty rose)
```

---

## Typography
- **H1:** Cormorant Garamond, 60-80px, weight 300
- **H2:** Cormorant Garamond, 42-54px, weight 400
- **Body:** Jost, 16-18px, line-height 1.8
- **Labels:** Jost, 11px, uppercase, letter-spacing 0.2em

---

## Treatments & Prices (THB)

### Skin & Facial
| Treatment | Price |
|---|---|
| Cosmetic Acupuncture | 2,500 |
| Holistic Facial | 2,500 |
| Skin Rehabilitation | 2,500 |
| Anti-Aging | 3,500 |
| Pigmentation | 3,500 |
| Rosacea | 3,500 |
| Acne | 3,500 |
| Signature 3-Hour Treatment | 6,000 |
| Herbal Soaking Bath | 3,500 |

### Traditional Chinese Medicine
- Full Body Acupuncture
- Hormonal Balance
- Stress & Nervous System
- Women's Health

### Wellness
- Thai Herbal Healing Baths
- Thai & Chinese Herbal Medicine
- Workshops
- Retreats
- Beauty Circles

---

## Critical Rules — Always Follow
1. **Never rebuild** the whole site — only change what is specifically requested
2. **Always maintain** the luxury, calm, feminine brand feel
3. **WhatsApp floating button** must appear on every single page — **except** the
   `/coming-soon` cover page while `COMING_SOON` mode is active (see below). That
   page deliberately has no nav, footer, WhatsApp button, or contact info, by
   explicit owner instruction (site isn't operational yet).
4. **Mobile first** — never break mobile responsiveness
5. **Before any change** — read the relevant file first, then explain what you'll do
6. **Images** — all go in `/public/images/` with descriptive names (no spaces)
7. **Git** — remind the user to commit before making changes
8. **Cloud sessions (claude.ai/code)** — when a change is finished, always open a pull
   request to `main` yourself, without being asked, and give the user its link with one
   plain sentence, in the user's language: click "Merge pull request", then "Confirm
   merge", and the change is live in about a minute. Never merge it yourself.

---

## "Coming Soon" Cover Page (added 2026-07-25)

The wellness center isn't operational yet, so the live site currently shows a
cover page instead of the real site — **the real site is fully intact underneath,
untouched.**

**Mechanism:** `middleware.ts` (project root) intercepts every request and, when
`COMING_SOON = true`, transparently rewrites it to `app/coming-soon/page.tsx`
(URL bar still shows the real domain/path). `app/layout.tsx` reads an
`x-coming-soon` header set by the middleware and skips rendering `Navigation`,
`Footer`, `FloatingWhatsApp`, and the JSON-LD business schema (which contains
phone/social links) whenever it's set — so the cover page has zero contact info,
as required.

**To take the cover down and show the real site** (a plain-language request like
"remove the coming soon page" / "go live" should be handled this way, no further
planning needed):
1. Open `middleware.ts`, change `const COMING_SOON = true;` to `false`.
2. Commit and `git push` to `main`.
3. Vercel auto-deploys from `main` — real site is live within ~1 minute.

No files need to be restored, deleted, or rebuilt — this is the entire procedure.
To bring the cover back later, flip it back to `true` the same way.

---

## Contact Placeholders (user to update)
- WhatsApp: `https://wa.me/message/LILLYKAIPHANGAN`
- Instagram: `@lillykaiphangan`
- Email: `hello@lillykaiphangan.com`
- Address: Koh Phangan, Surat Thani Province, Thailand 84280

---

## SEO Keywords to Maintain
- cosmetic acupuncture Koh Phangan
- Chinese medicine Thailand
- wellness retreat Koh Phangan
- holistic healing Koh Phangan
- herbal bath Koh Phangan
- natural skin treatment Thailand
