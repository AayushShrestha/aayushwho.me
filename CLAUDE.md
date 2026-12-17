@AGENTS.md

# Project: aayushwho.me

Personal website for Aayush Shrestha, stand-up comedian. It exists to **convert** people who found him on Instagram, TikTok or YouTube into contacts and ticket buyers (brand guidelines: `../Project Kul/docs/aayush_brand_guidelines.md`). The homepage is comedy only; other work gets its own pages later.

## Tech Stack (Critical Versions)

- **Next.js 16.2.1** — Has breaking changes from earlier versions. Before writing routing, data-fetching, or layout code, read `node_modules/next/dist/docs/`. Do not assume Next.js 13/14/15 conventions.
- **React 19.2.4** — App Router uses React canary with Server Components support
- **Tailwind CSS v4** — Uses `@tailwindcss/postcss`. No `tailwind.config.js`. Theme defined in `globals.css` via `@theme inline {}`. Do not look for a config file.
- **Framer Motion 12** — Used for all animations
- **TypeScript** — Strict mode enabled

## Project Structure

```
src/
  app/
    layout.tsx      # Root layout: fonts, metadata, Navbar wrapper
    page.tsx        # Main page: section order
    globals.css     # Tailwind import + theme tokens + global styles
  components/       # One file per section
  data/
    content.ts      # ALL site content lives here (videos, shows, merch, etc.)
public/images/      # Serve images from here (not /images/ root)
```

## Design System

Direction C, "Editorial" (chosen 2026-12-11; see BACKLOG "Brand realignment" and the mockups linked there).
The old "midnight club" look (club-* tokens, Anton, Merriweather, ParallaxDepth hero) is retired.

**Colors (Tailwind v4 tokens in `globals.css`):** `paper` #ece8e0 (background), `paper-deep` #e1dbd0, `ink` #141414 (text),
`ink-soft` #4f4a43 (secondary text, 7.2:1 on paper), `line` #c9c2b6 (rules), `accent` #c8102e (crimson, 4.8:1 on paper),
`accent-dark` (hover), `accent-soft` #ff8a8a (accent on ink backgrounds). Never put small accent text on `paper-deep` (4.3:1).

**Typography:** `font-display` = Instrument Serif (headlines, sentence case, accent word in `<em>`); body = Inter (`font-sans`).
Instrument Serif has no Devanagari: Nepali script falls back to Noto Serif Devanagari.

**Buttons:** use `btn.primary | dark | outline | link` from `components/fields.tsx`, and `JoinButton` to open the signup.

**Photos:** black-and-white cut-outs from the studio shoot in `public/images/aayush-{lean,hands,mic}.webp` (transparent).
`og.jpg` is the link-preview image.

## Key Conventions

- **Shows, tours, signups and messages come from Big Game** (Aayush's ticketing/audience app, sibling folder `Project Kul`, its decision 0059) via `src/lib/biggame.ts`. Server-side only; env `BIG_GAME_URL`, `BIG_GAME_API_KEY` (see `.env.example`). Never put shows in `content.ts` again.
- Lead forms post to this site's `/api/signup` and `/api/inquiry`, which forward to Big Game with the visitor's IP (for rate limiting). The signup form shows Big Game's consent text and sends its version; don't hardcode consent wording.
- Editorial content (videos, specials copy, socials) lives in `src/data/content.ts` — never hardcode content in components
- One component per section, named after the section (e.g., `Tours.tsx`)
- Components use `motion` from framer-motion for animations
- Images served from `/public/images/` — use Next.js `<Image>` component
- External images: only `img.youtube.com` is whitelisted in `next.config.ts`
- Mobile-first responsive design

## Pages

- `/`: Hero ("Aayush who?", next show near the visitor via `/api/geo` + `lib/nearest.ts`) → Tours → Showcase → InnerCircleBar → Specials → Lnbf → PPV → Connectivity → Footer.
- `/ig`, `/tt`, `/yt`: bio-link landing pages (`components/BioLanding.tsx`), `noindex`, every button tagged with the platform.
- `/lnbf`: the podcast, Let's Not Be Friends, in its own identity (blue, `.font-lnbf` = Londrina Solid, loaded only there). The logo at the top is animated (`LnbfLogo.tsx`: still first, then the looping WebP; stays still for reduced motion or data saving). All copy, platform links and promos are in `lnbf` in `content.ts`. `LnbfTalk.tsx` holds the promo videos (hidden while `promos` is empty) and the "What should we talk about next?" form (topic, guest, anonymous story, "we stopped being friends because…", or an answer to a promo). Messages go to Big Game's Inbox as a `question` starting with `[LNBF topic|guest|story|friends|answer]`; stories never carry a name. The page also pushes YouTube subscribes (`lnbf.subscribe`) and links both hosts' accounts (`lnbf.social`). Buttons use `lnbf*` placements, which get their own signup dialog copy and fall back to the `lnbf` link code.
- `src/data/bits.ts`: the full stand-up videos from the YouTube playlist `PLAYLIST` (not shorts, not every upload), each with `on`, `slug`, `title`, `about`, `special`. `npm run sync-bits` adds new playlist videos (RSS without a key, or the YouTube Data API with `YOUTUBE_API_KEY`, which also fills lengths) and never touches existing entries.
- Bit pages: `src/app/[bit]/page.tsx` (`/<slug>`, static, `dynamicParams=false`; VideoObject + BreadcrumbList JSON-LD, nearest show, signup, "Watch next" from `suggestionsFor` in `src/lib/bits.ts`) and the index `src/app/bits/page.tsx`. Signup placement `bit-<slug>`; `linkFor` falls back to the `bits` code. `sitemap.ts` and `robots.ts` list them. Canonical host is `https://www.aayushwho.me` (the apex redirects there).

`Merch.tsx`, `Bio.tsx` and `ParallaxDepth.tsx` are not used (kept for later; still in the old style).

## What Is Not Yet Implemented

- Merch purchase flow / cart
- PPV payment system
- Other pages (tech work, writing, direction)

## Dev Commands

```bash
npm run dev    # http://localhost:3030 (fixed: other apps use 3000)
npm run build
npm run lint
```
