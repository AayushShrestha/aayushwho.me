# BACKLOG

> Things only Aayush can do (keys, env vars, content, decisions): see `OWNER_TODO.md`.

---

## Epic 1: Hero CTA ✅
- [x] Add `heroContent` to `content.ts` (tagline, primaryCTA, secondaryCTA)
- [x] Add CTA buttons to `Hero.tsx`
- [x] Add social icons row to `Hero.tsx`
- [x] Extract `socialLinks` to `content.ts` for reuse across components

---

## Epic 2: Section Reorder ✅
- [x] Update `page.tsx` render order (Hero → Tours → Specials → Showcase → PPV → Community → Merch → Connectivity)
- [x] Update Navbar `navLinks` to match new order + add Inner Circle

---

## Epic 3: Community Section ✅
- [x] Add `communityContent` to `content.ts` (Discord + WhatsApp invite URLs)
- [x] Create `src/app/api/subscribe/route.ts` (email → `/data/subscribers.json`)
- [x] Create `src/components/Community.tsx` (Discord, WhatsApp, Newsletter cards)
- [x] Add `/data/` to `.gitignore`
- [ ] Fill in real Discord invite URL in `communityContent.discord.inviteUrl`
- [ ] Fill in real WhatsApp Broadcast Channel URL in `communityContent.whatsapp.inviteUrl`

---

## Epic 4: Copy Overhaul ✅
- [x] Add `sectionCopy` export to `content.ts`
- [x] Update `Hero.tsx` tagline
- [x] Update `Tours.tsx` + YouTube nudge
- [x] Update `Specials.tsx`
- [x] Update `Showcase.tsx` + YouTube nudge
- [x] Update `PPV.tsx`
- [x] Update `Merch.tsx`
- [x] Update `Connectivity.tsx` (shared `socialLinks` + new copy)

---

## Epic 5: Documentation ✅
- [x] Append Phase 2 section to `what_are_we_doing.md`
- [x] Create `BACKLOG.md`

---

## Epic 6: Stop the damage ✅ (2026-12-04)
- [x] Remove dummy shows, fake view counts, placeholder Discord/WhatsApp links
- [x] Hide Merch (component kept; returns when real). PPV restored at Aayush's request.
- [x] Remove Discord entirely
- [x] Replace `/api/subscribe` (wrote to a file Vercel doesn't keep)

---

## Epic 7: Big Game connection ✅ (2026-12-04, Big Game decision 0059)
- [x] `src/lib/biggame.ts`: server-side client (`BIG_GAME_URL`, `BIG_GAME_API_KEY`), feed cached 5 min
- [x] Tours from Big Game: live badges, tickets open Big Game checkout, first 8 + "See all dates"
- [x] Specials link to their Big Game tour when dates are on sale
- [x] Early-access signup (popup + Inner Circle bar + Contact) → `/api/signup` → Big Game, same fields/consent as the app
- [x] Popup rules: 30 s / half-way / exit intent, once per 14 days, never for people on the list; `?join` opens it
- [x] Heckle Box and booking form → `/api/inquiry` → Big Game Inbox
- [x] Event structured data (schema.org) from live shows
- [x] Production: key created in Big Game, env set on Vercel (`aayushwho-me`), deployed
- [ ] Fill `communityContent.whatsapp.inviteUrl` with the real channel link (hidden until then)
- [ ] Tracked links per placement (`BIG_GAME_LINKS`) so Big Game reports popup vs bar vs contact

---

## Brand realignment (2026-12-11)

Source: Aayush's brand guidelines (`Project Kul/docs/aayush_brand_guidelines.md`) and a strategy session on 2026-12-11.

**Decisions:**
- The site is for **conversion, not discovery.** Instagram, TikTok and YouTube bring people; the site turns them into contacts and ticket buyers. Visitors usually arrive from one specific video.
- **Comedian first.** "Stand-up comedian" is visible above the fold. The homepage is comedy only; other work gets its own pages.
- **Visual direction C, "Editorial"** (mockups: https://claude.ai/artifact/ML3qmU1nwgCPQmmcTJwJPG). Light warm paper (#ece8e0), ink (#141414), crimson accent (#c8102e). Instrument Serif display, Inter body. Black-and-white cut-out photography from the studio shoot (Drive photos #27, #31, #36). It replaces the "underground, exclusive club" look: the guidelines ask for an approachable person with an intentional presentation.
- **Bits are the stand-up videos on YouTube.** The site builds a page for each one from the channel; bits are not managed in Big Game.
- **No public reaction counters** (no "Ho ta hai" button, no laugh track, no like counts). Interaction on bit pages means exploring more videos and signing up.
- Podcast: **Let's Not Be Friends (LNBF)**, with Yozana, launching around January. Links are placeholders until Aayush supplies them.
- PPV: the uncut hour doesn't exist yet. It will be sold; until then it is honest "notify me" / taping copy, never "Watch Now".
- Copy is written in Aayush's voice by Aayush. Mockups use [placeholders]; never invent his opinions or experiences.

### Phase 1: before the January tour
- [x] Vercel Web Analytics in code (Aayush enables it in Vercel); placements for every button (Aayush creates the `BIG_GAME_LINKS` codes, OWNER_TODO 3b)
- [x] Restyle to direction C: tokens in `globals.css`, fonts in `layout.tsx`, cut-out photo assets
- [x] Hero: "Aayush who?", "Stand-up comedian, Kathmandu", one line in Aayush's voice, the next show near the visitor (Vercel geo headers → nearest Big Game show; fallback: next show), "Not your city? Tell me where to come."
- [ ] Copy pass on `content.ts` in Aayush's voice (Aayush writes or approves); Romanized Nepali where it's natural. Headings moved to sentence case; drafts marked DRAFT
- [ ] Re-pick the stand-up clips by joke quality, not view count (guidelines §15 content selection). View counts no longer shown
- [x] Move the TEDx/talk appearances off the comedy page (`talks` in content.ts, for `/who` later)
- [x] Real posters for the three specials (dates and two spelling fixes still to check on the artwork)
- [x] PPV section: "In the works" + "notify me" until the product exists
- [x] Bio-link landing pages `/ig`, `/tt`, `/yt` (mobile, tracked, next show + signup)
- [x] `/lnbf` podcast page: placeholder links (hidden until set) + "tell me when it launches" signup, and a podcast band on the homepage

### SEO plan (2026-12-16)
Goal: show up for "stand up comedian in nepal" and similar searches. This adds discovery through Google to a site planned for conversion only.

Audit: bots get full HTML; Lighthouse mobile 92-99 for speed on four pages; titles, canonicals, sitemap and video data are in place on this site. The gaps are the ticket site, too little text about Aayush and stand-up in Nepal, and few links in. Rankings and search volumes are unknown until Search Console is connected.

One page per kind of search:
| Search | Page |
|---|---|
| stand up comedian in nepal, nepali comedian, aayush shrestha | `/` and `/who` |
| best stand up comedians in nepal, stand up comedy in kathmandu, open mic kathmandu | `/stand-up-comedy-in-nepal` |
| comedy show kathmandu / pokhara / tickets | ticket site show and tour pages |
| book a comedian nepal, corporate event comedian | `/book` |
| nepali stand up comedy (videos) | `/bits` and each bit |

**1. Fix first**
- [x] Ticket site (Big Game 0064): show, tour and home pages were titled "Admin", with no description, canonical, share image or event data, and there was no robots.txt or working sitemap
- [x] Test shows hidden from this site and from Google (Big Game 0064). Still to do before selling: turn test mode off
- [ ] Connect Search Console for both domains, submit sitemaps, record the starting point
- [x] "First stand-up open mic in Nepal" (Comedy Tuk Tuk): confirmed by Aayush, kept
- [x] Homepage: say "Stand-up comedian in Nepal" in the title and the main heading; H1 is only "Aayush who?"
- [x] `/bits`: heading "Nepali stand-up"
- [ ] Untick the duplicate Newar video
- [x] Person data: photo, Devanagari name, IMDb; one shared id across pages
- [ ] Apex redirect 307 -> 308 (Vercel)

**2. New pages (Aayush supplies facts and voice)**
- [ ] `/who`: bio, TV, specials, press
- [ ] `/stand-up-comedy-in-nepal`: an insider's guide to the scene, venues, open mics and other comedians
- [ ] `/book`: formats, past clients, how booking works
- [ ] One page per special: `/mujibaad` first
- [ ] Bit pages: a real paragraph and a transcript each

**3. Links in**
- [ ] Every YouTube description links to its bit page; site link on the channel, IMDb, Facebook, Instagram, TikTok
- [ ] Ask venues, Comedy Circle, co-performers and past press to link; pitch the tour to the press with the site link

**4. Review monthly in Search Console**; improve the pages sitting in positions 5-20 first.

### LNBF page (2026-12-16)
Decided: LNBF signups join Aayush's own list; the page is in English with Romanized Nepali sub-headings; no live recordings. No public vote counts.
- [x] `/lnbf` landing page: logo, signup, promo videos each with a question, "What should we talk about next?" form (topic, guest, anonymous story, "we stopped being friends because…"), WhatsApp share, its own share image
- [x] **Signup consent covers the podcast** (2026-12-18, Big Game 0065): podcast buttons use a short signup (email or mobile, no city) with its own wording, "Tell me when a new Let's Not Be Friends episode is out, and when Aayush announces shows."
- [x] **Team Aayush vs Team Yozana** (2026-12-18): joining = signing up; Big Game tags `lnbf-team-aayush`/`-yozana` (last pick wins). The bar is the real split, 50–50 until 30 people pick; no numbers shown (Aayush asked for the bar)
- [x] After "Send it" on the talk form, the signup pops up (not for people already signed up on this browser)
- [ ] Add the promos and, at launch, the platform links
- [ ] "Aayush or Yozana?": pick a side on each promo; result revealed in the episode
- [ ] Episode pages, like the bit pages, once episodes are out, with "What did we get wrong?"
- [ ] Maybe: unpopular opinions, Ask Aayush / Ask Yozana, Instagram voice notes

### Phase 2: bit pages (during the tour)
- [x] `src/data/bits.ts`: every upload with an `on` checkbox (all ticked; Aayush unticks) + `npm run sync-bits` (YouTube Data API key needed for the full list; seeded from RSS with the latest 15)
- [x] Bits = the stand-up playlist (full sets), not channel uploads (2026-12-11)
- [x] `/<bit-slug>` page, SEO first: title/description/canonical/OG video, VideoObject + Breadcrumb JSON-LD, sitemap; nearest show; signup; "Watch next" (4: same special, then newest); `/bits` index
- [ ] Show the special + length on bit pages once `special` is set and sync has run with an API key
- [ ] **"Get the next one first"**: signup to be told when a new bit is uploaded. **Staff send the message by hand** (decided 2026-12-11) as a Big Game campaign to those signups. Big Game's short signup now takes tags (0065), so this can tag `new-videos` (segments already filter by tag; a tracked link alone only records the first touch)
- [ ] Per-bit tracked link so Big Game reports signups and tickets by bit (placements `bit-<slug>` already sent; today they all use the `bits` code)
- [ ] Reel captions and Linktree auto-replies point to bit pages

### Phase 3: after the tour
- [ ] `/who`: about page in Aayush's voice, not a résumé; links to the creator pages
- [ ] Creator pages: `/made` (software, AI), `/films`; in the footer and on `/who`, not in the main nav
- [ ] `/book`: promoter page with real audience numbers by country (approved to show publicly)
- [ ] City demand pages (`/sydney`, `/dubai`, …) with a public demand counter ("212 of 300 want a show here")
- [ ] Audience reactions from Big Game's post-show ratings (0061): real quotes, shared with consent
- [ ] `/hour`: ticketed taping of the uncut hour; attendees get the video; online presale

### Later (planned, not now)
- [ ] "The part I cut": a short trimmed segment per bit, unlocked by joining the list (needs Aayush to cut segments)
- [ ] Referral share on bit pages ("send it to the friend who…", Big Game `r/[code]`)
- [ ] "Think I've got it wrong?" argument box on bit pages → Big Game Inbox

---

## Epic 8: Growth (older list; most items moved into the plan above)
- [ ] Short memorable redirects for videos and stage: `/tickets`, `/ask`, `/tour`, `/join`
- [ ] Podcast "send a question" form → Inbox (kind: question)
- [ ] Performance: move static sections to Server Components; measure LCP/JS before/after
- [ ] Merch "Notify me" (demand signal) when merch is close

---

## Backlog (Future)

### Community
- [x] ~~Integrate email newsletter with an ESP~~ → signups go to Big Game (Epic 7)
- [x] ~~Heckle Box handler~~ → Big Game Inbox (Epic 7)

### Content
- [x] ~~Replace placeholder images in Specials section~~ → real posters (2026-12-11)
- [ ] Add real merch product images and links
- [x] ~~Update `upcomingShows`~~ → shows come from Big Game (Epic 7)
- [ ] Verify YouTube video IDs are the correct public videos

### Pages
- [ ] Build out tech work page (`/tech`)
- [ ] Build out writing/direction page (`/writing`)

### SEO & Performance
- [x] ~~Add `metadata` export to `layout.tsx`~~ (done; og image `/images/og.jpg`)
- [x] Add structured data (JSON-LD) for events (upcoming shows)
- [ ] Audit image sizes and add proper `sizes` props to all `<Image>` components
