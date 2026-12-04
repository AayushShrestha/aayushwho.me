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

## Epic 8: Growth (next)
- [ ] City/region interest pages (`/australia`, `/uae`, `/usa`): signup with country preset + public fan counter
- [ ] Short memorable redirects for videos and stage: `/tickets`, `/ask`, `/tour`, `/join`
- [ ] Booking/press page for promoters with real audience numbers by country (from Big Game)
- [ ] YouTube section from the channel's RSS feed (latest uploads, no maintenance, no invented numbers)
- [ ] Podcast "send a question" form → Inbox (kind: question)
- [ ] Web analytics (Vercel Web Analytics) to measure visits and popup conversion
- [ ] Performance: move static sections to Server Components; measure LCP/JS before/after
- [ ] Merch "Notify me" (demand signal) when merch is close

---

## Backlog (Future)

### Community
- [x] ~~Integrate email newsletter with an ESP~~ → signups go to Big Game (Epic 7)
- [x] ~~Heckle Box handler~~ → Big Game Inbox (Epic 7)

### Content
- [ ] Replace placeholder images in Specials section (all three use `mujibaad.png`)
- [ ] Add real merch product images and links
- [x] ~~Update `upcomingShows`~~ → shows come from Big Game (Epic 7)
- [ ] Verify YouTube video IDs are the correct public videos

### Pages
- [ ] Build out tech work page (`/tech`)
- [ ] Build out writing/direction page (`/writing`)

### SEO & Performance
- [ ] Add `metadata` export to `layout.tsx` (title, description, og:image)
- [x] Add structured data (JSON-LD) for events (upcoming shows)
- [ ] Audit image sizes and add proper `sizes` props to all `<Image>` components
