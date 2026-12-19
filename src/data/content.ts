export const heroContent = {
  // DRAFT 2026-12-11, facts only, first person like the rest of the site. Aayush to edit.
  identity: "Stand-up comedian in Kathmandu, Nepal.",
  line: "I've been doing stand-up since 2017. Next, I'm taking Mujibaad around Nepal.",
  primaryCTA: { label: "Get on the list" },
  noCity: "Not your city?",
  noCityCta: "Tell me where to come.",
};

// The early-access list, in Aayush's voice. DRAFT 2026-12-08: Aayush to edit.
// The consent wording is not here: it comes from Big Game and must stay as it is.
export const signupCopy = {
  heading: "Get on",
  headingAccent: "the list.",
  body: "Tickets go to this list 48 hours before anyone else. I'll also tell you when I'm coming to your city, in Nepal or wherever you've run off to. That's all. No newsletter. No thoughts on productivity.",
  submit: "Put me on the list",
  doneHeading: "You're",
  doneHeadingAccent: "in.",
  doneBody: "Next time tickets go up, you'll get them before the public does. Check your email.",
  bar: {
    heading: "Never miss",
    headingAccent: "a show.",
    body: "Tickets 48 hours early. A heads-up when I'm in your city. Nothing else.",
  },
};

// A reward for joining, shown the moment someone signs up (no email round trip).
// Hidden until videoId is set: an UNLISTED YouTube video that isn't anywhere else.
export const signupReward = {
  promise: "Join and watch a bit that never went online.",
  doneHeading: "As promised.",
  videoId: null as string | null,
};

// Press lines, quoted exactly. Shown next to the signup.
export const pressQuote = {
  text: "At the forefront of the country's stand-up scene.",
  source: "The Kathmandu Post",
  url: "https://kathmandupost.com/art-entertainment/2023/05/11/a-night-of-pure-comedy-gold",
};

export type SocialLink = { platform: string; href: string; icon: string };

export const socialLinks: SocialLink[] = [
  { platform: "Instagram", href: "https://www.instagram.com/aayush_who/", icon: "instagram" },
  { platform: "YouTube",   href: "https://www.youtube.com/@AayushWho",    icon: "youtube" },
  { platform: "TikTok",    href: "https://www.tiktok.com/@aayush_who",    icon: "tiktok" },
  { platform: "X",         href: "https://x.com/aayush_who",              icon: "x" },
  { platform: "Facebook",  href: "https://www.facebook.com/AayushWho/",   icon: "facebook" },
];

export const communityContent = {
  whatsapp: {
    // The WhatsApp channel link. Hidden on the site until it's filled in.
    inviteUrl: null as string | null,
  },
};

export const sectionCopy = {
  specials: {
    heading: "Currently",
    headingAccent: "performing.",
    subheading: "Three shows. Three different rooms. Pick the one that suits how much honesty you can handle.",
    notifyCta: "Tell me when it's on",
  },
  tours: {
    heading: "Catch it",
    headingAccent: "live.",
    // DRAFT (agency voice flagged 2026-12-11): Aayush to rewrite.
    subheading: "Dates and venues. Seats go fast — especially the good ones.",
    soldOutCta: "Join the waitlist",
    noCityText: "Don't see your city? Tell me where to come.",
    noCityCta: "Bring the show here",
  },
  ppv: {
    // The hour isn't recorded yet (2026-12-11): say so. "Watch now" only once link is set.
    badge: "In the works",
    description: "The full ninety minutes — everything that didn't make it to the free version. No softening, no edits.",
    cta: "Watch Now",
    // Shown while ppvSpecials[0].link is null: collects signups instead.
    notifyCta: "Tell me when it drops",
  },
  showcase: {
    standUpHeading: "The bits that",
    standUpHeadingAccent: "got loud.",
    standUpSubheading: "Start here. Pick a clip. See which one you send to a friend.",
    podcastHeading: "HEARD ON",
    podcastHeadingAccent: "OTHER MICS",
    podcastSubheading: "Turns out people find it worth recording when I talk.",
    afterVideo: "Funnier in the room.",
    afterVideoCta: "Get on the list",
    youtubeNudge: "More on YouTube. New stuff goes up regularly.",
  },
  merch: {
    heading: "Wear",
    headingAccent: "the bit.",
    subheading: "Official gear. Actual quality. Wearable proof that you were here.",
  },
  connectivity: {
    heckleHeading: "The Heckle Box",
    heckleSubheading: "Leave a joke, a burn, or a genuine question. Might use it on stage. Might not. Fifty-fifty.",
    heckleSubmit: "Drop the Mic",
    heckleThanks: "Received. No promises.",
    heckleFollowUp: "Want to hear it live? Get on the list.",
    connectHeading: "Elsewhere",
    bookingHeading: "For Bookings",
    bookingSubheading: "Stand-up gigs, tours abroad, writing rooms, corporate events. Tell me what you have in mind.",
    bookingCta: "Book Aayush",
  },
  community: {
    heading: "The inner",
    headingAccent: "circle.",
    subheading: "The closer you get, the better it gets. Pick your level of involvement.",
    whatsapp: {
      title: "WhatsApp Channel",
      description: "News, clips and the odd bad take, straight to WhatsApp.",
      cta: "Follow",
    },
    list: {
      title: "The early-access list",
      description: "Tickets 48 hours early, and a heads-up when I'm in your city. Nothing else.",
      cta: "Get on the list",
    },
  },
};

// The clips on the homepage. First one plays by default.
// TODO(Aayush): re-pick by joke quality, not views (brand guidelines 15, content selection).
// Candidates: src/data/bits.ts. views are no longer shown on the site.
export const standUpVideos = [
  { id: "Qb05Duq8m1U", title: "It's My Show: Rabindra Dhant, Diwiz and Oshin", views: 276_545 },
  { id: "LItBaAg30Y4", title: "Nepal's Gen-Z Revolution", views: 225_114 },
  { id: "7DU8DNl3HHM", title: "Rappers vs Comedians", views: 235_143 },
  { id: "Ttwbda-mS08", title: "Rachana Gurung, Miss Nepal and the Flying Car", views: 135_678 },
];

// Talks and podcast appearances on other channels. Not on the comedy page (brand
// guidelines 3.1: not "an intellectual who occasionally performs comedy"); for /who later.
export const talks = [
  { id: "buaHOLJ0x-c", title: "Stand-Up Comedy", host: "TEDxSanepa" },
  { id: "APyu9gBJa6M", title: "We Will Go Nowhere If We Don't Talk", host: "TEDxSaurahaRoad" },
  { id: "pHTMzkJFSdE", title: "On Air With Sanjay #338, with Sujan Zimba", host: "Sanjay Silwal Gupta" },
  { id: "Fo6-WmUnWus", title: "On Air With Sanjay #742, with Utsav Sapkota and Kshitiz KC", host: "Sanjay Silwal Gupta" },
  { id: "lsHUiv3MH6E", title: "The Last Question, with BT Kancha", host: "Sajan Shrestha" },
  { id: "kV_Lr1umpbI", title: "Embarrassment Is Better Than Regret", host: "The StoryYellers" },
];

export const specialsList = [
  {
    title: "Mujibaad",
    description: "A socio-political commentary on Nepal reflecting the harsh and uncanny realities of Nepali society, delivered with pure aloofness.",
    imagePath: "/images/mujibaad-poster.webp" as string | null, // Nepal tour poster, 2026-12-08
    imageFit: "cover" as "cover" | "contain",
  },
  {
    title: "Dark, Dirty, and Dangerous",
    description: "All the dark materials that will never see the light of the internet. Strict door policy: No weak stomachs.",
    // Poster from a past show (April 12, Mustang Pub, Pokhara). Swap for an undated one when there is one.
    imagePath: "/images/dark-dirty-poster.webp",
    imageFit: "cover" as const,
  },
  {
    title: "Gender In.Equality",
    description: "A Double Headliner Stand-up Special performed alongside Yozana Magar, dissecting the gender dynamics of modern Nepal.",
    // Square poster for the 20 December show at Titos Pub, Thamel; shown whole, not cropped.
    imagePath: "/images/gender-inequality-poster.webp",
    imageFit: "contain" as const,
  }
];

export const merchItems = [
  {
    id: 1,
    name: "The 'Aloof' Graphic Tee",
    price: "Rs. 1,500",
    link: "#",
  },
  {
    id: 2,
    name: "Mujibaad Tour Hoodie",
    price: "Rs. 3,500",
    link: "#",
  },
  {
    id: 3,
    name: "AAYUSHWHO Signature Cap",
    price: "Rs. 900",
    link: "#",
  }
];

export const ppvSpecials = [
  {
    title: "Mujibaad (Extended Uncut)",
    description: "The full, uncensored 90-minute socio-political hour. No holding back.",
    price: "Rs. 500",
    // null until the real watch link exists; the section then collects "notify me" signups.
    link: null as string | null,
  }
];

// Let's Not Be Friends (LNBF): Aayush and Yozana Magar's podcast, launching around January 2027.
// Each link is hidden until it's set. TODO(Aayush): links, artwork, launch date.
export const lnbf = {
  name: "Let's Not Be Friends",
  short: "LNBF",
  hosts: "Yozana Magar and Aayush Shrestha",
  // DRAFT, from the brand guidelines' description of the show. Aayush to rewrite.
  tagline: "Relationships, everyday life, and the two of us talking about them.",
  status: "Coming in January.",
  launchCta: "Tell me when it's out",
  links: {
    youtube: null as string | null,
    spotify: null as string | null,
    instagram: null as string | null,
  },
  // The signup dialog when it's opened from an LNBF button: email or phone, no
  // city (Big Game 0065). It's the same list as the shows, and the tick box says so.
  consentVersion: "lnbf-v1",
  signup: {
    heading: "Know when",
    headingAccent: "it's out.",
    body: "We'll tell you when a new episode is out. It's the same list as Aayush's shows, so you'll hear about those too.",
    doneBody: "You'll hear from us when a new episode is out.",
    // After "Send it" on the talk form.
    sentHeading: "Want to hear",
    sentHeadingAccent: "if we use it?",
    sentBody: "Sign up and we'll tell you when a new episode is out.",
    contactLabel: "Email or mobile number",
    contactHint: "Outside Nepal? Start a number with + and your country code.",
    nameLabel: "Name (optional)",
    submit: "Tell me",
  },
  // Team Aayush vs Team Yozana. The bar is the real split of everyone who picked a
  // side, but it stays 50–50 until 30 have. No numbers are shown. `ne` is a DRAFT.
  teams: {
    heading: "Whose side are you on?",
    ne: "Timi kasko side ma?",
    // Shown instead while Big Game can't take podcast signups (only the socials then).
    followHeading: "Follow us.",
    followNe: "Sathi nabhae pani follow garna milcha.",
    body: "Pick a team and follow them. You'll hear when a new episode is out.",
    minPicks: 30,
    // Left to right as in the logo. Heads are cut from the logo (~/Work/lnbf-motion/layers).
    sides: [
      { id: "yozana", name: "Yozana", cta: "Join Team Yozana", head: "/images/lnbf-head-yozana.webp", headW: 342 },
      { id: "aayush", name: "Aayush", cta: "Join Team Aayush", head: "/images/lnbf-head-aayush.webp", headW: 308 },
    ],
    dialogHeading: "Team",
    dialogBody: "Sign up to join. You'll hear when a new episode is out.",
    joined: "You're on Team",
    switchCta: "Switch",
    doneBody: "Welcome to the team. You'll hear from us when a new episode is out.",
  },
  // Romanized Nepali sub-headings (`ne`) are DRAFTS. Aayush and Yozana to check.
  // The "make the next episode" form. One option at a time; `id`s are what
  // /api/inquiry accepts, and they label the message in Big Game's Inbox.
  talk: {
    heading: "What should we talk about next?",
    ne: "Aba ke ko kura garne?",
    body: "Give us a topic, a guest or a story. The good ones end up on the show.",
    options: [
      { id: "topic", tab: "A topic", label: "What should we talk about?", rows: 3 },
      { id: "guest", tab: "A guest", label: "Why them?", rows: 3 },
      { id: "story", tab: "An anonymous story", label: "What happened?", rows: 7 },
      { id: "friends", tab: "Why we're not friends", label: "We stopped being friends because…", rows: 3 },
    ],
    guestName: "Who should we have on?",
    guestLink: "A link to them (optional)",
    answerLabel: "Your side",
    nameLabel: "What should we call you? (optional)",
    storyRule: "We won't know who sent this. We might read it out, so leave out real names, theirs and yours.",
    rule: "We might read this out on the show, so leave out other people's real names.",
    submit: "Send it",
    doneHeading: "Got it.",
    doneBody: "If we use it, you'll hear it on the show.",
    again: "Send another one",
  },
  promosCopy: { heading: "Who's right?", ne: "Ko sahi, ko galat?", cta: "Tell us your side" },
  // Promo videos, shown in this order. The section stays hidden while this is empty.
  // `question` is what the two of you argue about; answers arrive in the Inbox with it on top.
  // { youtubeId: "XXXXXXXXXXX", question: "Can you stay friends with an ex?", vertical: true }
  promos: [] as LnbfPromo[],
  subscribe: {
    // sub_confirmation=1 asks "Subscribe?" on desktop; phones open the channel.
    url: "https://www.youtube.com/@AayushWho?sub_confirmation=1",
    cta: "Subscribe on YouTube",
    heading: "Let's not be friends. Just subscribe.",
    ne: "Subscribe garyo ki nai?",
  },
  // Each host's links, shown on their team card. Icons: instagram, youtube, tiktok, x, facebook.
  social: {
    hosts: [
      {
        name: "Yozana",
        links: [
          { platform: "Instagram", href: "https://www.instagram.com/yoznaamagar/", icon: "instagram" },
          { platform: "YouTube", href: "https://www.youtube.com/@YozanaThapaMagar", icon: "youtube" },
          { platform: "TikTok", href: "https://www.tiktok.com/@yoznaamagar", icon: "tiktok" },
          { platform: "Facebook", href: "https://www.facebook.com/yoznaa.thapamagar", icon: "facebook" },
        ],
      },
      { name: "Aayush", links: socialLinks },
    ],
  },
  share: {
    heading: "Thinking of someone?",
    ne: "Usailai pathaideu.",
    cta: "Send it on WhatsApp",
    message: "Let's not be friends. https://www.aayushwho.me/lnbf",
  },
};
export type LnbfPromo = { youtubeId: string; question: string; vertical: boolean };

// Pages behind the bio link on each platform (/ig, /tt, /yt). Each one is tracked
// separately: add "ig", "tt", "yt" to BIG_GAME_LINKS.
export const bioPages = {
  ig: { platform: "Instagram" },
  tt: { platform: "TikTok" },
  yt: { platform: "YouTube" },
} as const;
export type BioPlatform = keyof typeof bioPages;
