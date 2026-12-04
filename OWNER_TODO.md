# What Aayush needs to do

Things only you can do, because they need your logins, accounts or decisions. Tick them off here.
Added 2026-12-04, when the site was connected to Big Game.

## 1. Connect the site to Big Game (required — until then Tours shows "Nothing on sale")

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
   `Website popup`, `Website bar`, `Website contact`, `Website no-shows`, `Website ?join link`.
2. Copy each link's code (the 8 characters after `/s/`).
3. In Vercel (aayushwho-me), add:
   `BIG_GAME_LINKS` = `{"popup":"CODE","bar":"CODE","contact":"CODE","tours-empty":"CODE","join-link":"CODE"}`
4. Redeploy.

## 4. Check the Inbox regularly

Booking requests and Heckle Box messages now land in Big Game → **Inbox** (not email).
Decide who on the team answers bookings, and how quickly. Mark each one "handled" when done.

## 5. Content still to supply

- **Specials images:** all three specials use `mujibaad.png`. Send the real posters.
- **Videos:** confirm the four YouTube videos in `content.ts` are the ones you want (titles were placeholders).
- **Merch / pay-per-view:** hidden for now. Say when either is real, and we bring the section back.
- **Tour names:** a special links to its tour when the Big Game tour's name contains the special's title
  (e.g. a tour named "Mujibaad Nepal Tour 2027" links from "Mujibaad").

## 6. Decisions for later

- City/region pages (`/australia`, `/uae`, …) with a public fan counter: go ahead? (BACKLOG Epic 8)
- A booking/press page for promoters showing real fan numbers by country: OK to show those numbers publicly?
- Web analytics (Vercel Web Analytics, free tier): OK to enable?

## Already done for you

- Dummy shows, fake view counts, Discord and placeholder links are gone; Merch and PPV hidden.
- Signups, heckles and bookings go to Big Game (no more lost emails).
- `contact@aayushwho.me` is no longer shown on the site (it had no mailbox; bookings use the form now).
