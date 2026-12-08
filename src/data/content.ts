export const heroContent = {
  // Above the name while something is on sale in Big Game, e.g. "Mujibaad Nepal Tour: tickets on sale".
  onSaleSuffix: "Tickets on sale",
  // The main button opens the early-access signup; the second goes to the dates.
  primaryCTA: { label: "Get Early Access" },
  secondaryCTA: { label: "See Upcoming Shows", href: "#tours" },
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

export const socialLinks = [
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
    heading: "CURRENTLY",
    headingAccent: "PERFORMING",
    subheading: "Three shows. Three different rooms. Pick the one that suits how much honesty you can handle.",
    notifyCta: "Tell me when it's on",
  },
  tours: {
    heading: "CATCH IT",
    headingAccent: "LIVE",
    subheading: "Dates and venues. Seats go fast — especially the good ones.",
    soldOutCta: "Join the Waitlist",
    noCityText: "Don't see your city? Tell me where to come.",
    noCityCta: "Bring the Show Here",
  },
  ppv: {
    badge: "Uncut. Unfiltered. Yours.",
    description: "The full ninety minutes — everything that didn't make it to the free version. No softening, no edits.",
    cta: "Watch Now",
    // Shown while ppvSpecials[0].link is null: collects signups instead.
    notifyCta: "Notify Me When It Drops",
  },
  showcase: {
    standUpHeading: "THE BITS THAT",
    standUpHeadingAccent: "GOT LOUD",
    standUpSubheading: "Start here. Pick a clip. See which one you send to a friend.",
    podcastHeading: "HEARD ON",
    podcastHeadingAccent: "OTHER MICS",
    podcastSubheading: "Turns out people find it worth recording when I talk.",
    afterVideo: "Funnier in the room.",
    afterVideoCta: "Get Early Access",
    youtubeNudge: "More on YouTube. New stuff goes up regularly.",
  },
  merch: {
    heading: "WEAR",
    headingAccent: "THE BIT",
    subheading: "Official gear. Actual quality. Wearable proof that you were here.",
  },
  connectivity: {
    heckleHeading: "THE HECKLE BOX",
    heckleSubheading: "Leave a joke, a burn, or a genuine question. Might use it on stage. Might not. Fifty-fifty.",
    heckleSubmit: "Drop the Mic",
    heckleThanks: "Received. No promises.",
    heckleFollowUp: "Want to hear it live? Get on the list.",
    connectHeading: "CONNECT",
    bookingHeading: "For Bookings",
    bookingSubheading: "Stand-up gigs, tours abroad, writing rooms, corporate events. Tell me what you have in mind.",
    bookingCta: "Book Aayush",
  },
  community: {
    heading: "THE INNER",
    headingAccent: "CIRCLE",
    subheading: "The closer you get, the better it gets. Pick your level of involvement.",
    whatsapp: {
      title: "WhatsApp Channel",
      description: "News, clips and the odd bad take, straight to WhatsApp.",
      cta: "Follow",
    },
    list: {
      title: "The Early-Access List",
      description: "Tickets 48 hours early, and a heads-up when I'm in your city. Nothing else.",
      cta: "Get Early Access",
    },
  },
};

// Picked 2026-12-08 by views and likes on youtube.com/@AayushWho. First one plays by default.
// views: YouTube view counts, last checked 2026-12-08. Refresh now and then.
export const standUpVideos = [
  { id: "Qb05Duq8m1U", title: "It's My Show: Rabindra Dhant, Diwiz and Oshin", views: 276_545 },
  { id: "LItBaAg30Y4", title: "Nepal's Gen-Z Revolution", views: 225_114 },
  { id: "7DU8DNl3HHM", title: "Rappers vs Comedians", views: 235_143 },
  { id: "Ttwbda-mS08", title: "Rachana Gurung, Miss Nepal and the Flying Car", views: 135_678 },
];

// Talks and podcast appearances on other channels.
export const podcasts = [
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
    imagePath: "/images/mujibaad.png", // Reusing this image temporarily
  },
  {
    title: "Dark, Dirty, and Dangerous",
    description: "All the dark materials that will never see the light of the internet. Strict door policy: No weak stomachs.",
    imagePath: "/images/mujibaad.png",
  },
  {
    title: "Gender In.Equality",
    description: "A Double Headliner Stand-up Special performed alongside Yozana Magar, dissecting the gender dynamics of modern Nepal.",
    imagePath: "/images/mujibaad.png",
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
