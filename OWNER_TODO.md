# What Aayush needs to do

Things only you can do, because they need your logins, accounts or decisions. Tick them off here.
Added 2026-12-04, when the site was connected to Big Game.

## 1. ✅ Connect the site to Big Game (done by Claude, 2026-12-04)

Key "Website (aayushwho.me)" was created in Big Game and set on Vercel (`BIG_GAME_URL`, `BIG_GAME_API_KEY`).
The steps below are only for **rotating** the key later.

1. Sign in to Big Game: https://control.aayushwho.me → **Settings** → **API keys**.
2. Create a key named `Website`. **Copy it right away; it's shown only once.**
3. In Vercel → project **aayushwho-me** → Settings → Environment Variables, add, for **Production** (and Preview if you like):
   - `BIG_GAME_URL` = `https://control.aayushwho.me`
   - `BIG_GAME_API_KEY` = the key you copied
4. Redeploy the site: Vercel → Deployments → latest → **Redeploy** (env changes need a new deploy).
5. Check: www.aayushwho.me shows your on-sale shows, and the "Get Early Access" popup has a city list.
   A signup should appear in Big Game → Contacts within seconds.

If the key ever leaks: revoke it in Big Game → Settings → API keys, create a new one, repeat step 3–4.

## 2. Turn on the WhatsApp channel link (optional)

The WhatsApp buttons are hidden until there's a real link.

- Put the channel's invite link in `src/data/content.ts` → `communityContent.whatsapp.inviteUrl` (or ask Claude to).

## 3. Track which part of the site brings signups (optional, recommended)

Big Game can show popup vs bar vs contact section vs video links separately.

1. Big Game → **Links** → create one link per placement, destination **signup page**, channel "website":
   `Website popup`, `Website bar`, `Website contact`, `Website no-shows`, `Website ?join link`,
   `Website hero`, `Website nav`, `Website no-city`, `Website specials`,
   `Website after video`, `Website PPV notify`, `Website after heckle`.
2. Copy each link's code (the 8 characters after `/s/`).
3. In Vercel (aayushwho-me), add:
   `BIG_GAME_LINKS` = `{"popup":"CODE","bar":"CODE","contact":"CODE","tours-empty":"CODE","join-link":"CODE","hero":"CODE","nav":"CODE","no-city":"CODE","specials":"CODE","showcase":"CODE","ppv":"CODE","heckle":"CODE"}`
4. Redeploy.

## 3b. Brand realignment (2026-12-11): what only you can do

- **Bio links:** point Instagram's bio at `aayushwho.me/ig`, TikTok's at `/tt`, YouTube's at `/yt`. Add `ig`, `tt`, `yt`, `lnbf` (and `hero`, `hero-no-city`, `hero-abroad`) to `BIG_GAME_LINKS`.
- **Vercel Web Analytics:** turn it on in Vercel → aayushwho-me → Analytics (the code is in; it records nothing until it's enabled).
- **Your words:** the hero line in `content.ts` (`heroContent.line`) is your own description from the old brief, as a draft. Rewrite it, and the Tours subheading flagged DRAFT.
- **Bits:** in `src/data/bits.ts`, rewrite each `about` (DRAFTS, one or two sentences, they're what Google shows), set `special` where a bit is from a show, and untick one of the two Newar surname videos (the second is a reupload). Re-pick the homepage clips (`standUpVideos`): three of the four aren't in the playlist.
- **Big Game link:** add a `bits` tracked-link code to `BIG_GAME_LINKS` so bit-page signups are attributed.
- **Search Console:** add www.aayushwho.me and submit `https://www.aayushwho.me/sitemap.xml`.
- **YouTube API key** (optional, adds lengths): Google Cloud → YouTube Data API v3 → API key, then `YOUTUBE_API_KEY=… npm run sync-bits`.
- **Photos:** the Drive has 724×1086 exports. The full-resolution originals of photos #27, #31, #36 would look sharper on phones.
- **Specials posters** (still all `mujibaad.png`) and **LNBF** links, artwork and launch date.

## 3c. Let's Not Be Friends

- **Promos:** send each YouTube link with its question, or add them to `lnbf.promos` in `content.ts`.
- **Check the Romanized Nepali lines** (`ne` in `lnbf`) and the tagline with Yozana. They're drafts.
- **At launch:** set `lnbf.links` (YouTube, Spotify, Instagram). The "Tell me when it's out" button becomes the platform buttons.
- **Teams:** to email one team, filter contacts by the tag `lnbf-team-aayush` or `lnbf-team-yozana` in Big Game. Phone-only signups can't be messaged until SMS exists.
- **Check "Timi kasko side ma?"** under "Whose side are you on?". It's a draft.
- **Messages from the page** arrive in Big Game → Inbox → Questions, labelled `[LNBF topic]`, `[LNBF guest]`, `[LNBF story]`, `[LNBF friends]` or `[LNBF answer]`. Never read real names out.

## 4. Check the Inbox regularly

Booking requests and Heckle Box messages now land in Big Game → **Inbox** (not email).
Decide who on the team answers bookings, and how quickly. Mark each one "handled" when done.

## 5. Content still to supply

- **Specials images:** all three specials use `mujibaad.png`. Send the real posters.
- **Pay-per-view (The Hour):** back on the page, but its price (Rs. 500) and "Watch Now" link (`#`) are placeholders. Send the real link/price, or say if the button should collect "notify me" signups until it's ready.
- **Merch:** hidden for now. Say when it's real, and we bring the section back.
- **Tour names:** a special links to its tour when the Big Game tour's name contains the special's title
  (e.g. a tour named "Mujibaad Nepal Tour 2027" links from "Mujibaad").

## 6. Decisions for later

- City/region pages (`/australia`, `/uae`, …) with a public fan counter: go ahead? (BACKLOG Epic 8)
- A booking/press page for promoters showing real fan numbers by country: OK to show those numbers publicly?

## Already done for you

- Dummy shows, fake view counts, Discord and placeholder links are gone; Merch hidden.
- Signups, heckles and bookings go to Big Game (no more lost emails).
- `contact@aayushwho.me` is no longer shown on the site (it had no mailbox; bookings use the form now).
