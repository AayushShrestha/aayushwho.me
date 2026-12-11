// Bits: the videos on youtube.com/@AayushWho that get their own page on the site
// (BACKLOG: Brand realignment, Phase 2).
//
// `on` is the checkbox: true = it's a bit and gets a page, false = leave it out
// (coding sessions, vlogs, anything that isn't stand-up). Everything starts
// ticked; untick what you don't want.
// `special`: which show it's from (e.g. "Mujibaad"), so the page can sell that show.
//
// `npm run sync-bits` (needs YOUTUBE_API_KEY) adds new uploads and keeps your
// ticks and specials. Until it has run once with a key, this list only has the
// 15 most recent uploads (from the channel's RSS feed) plus the homepage clips.

export type Bit = {
  on: boolean;
  id: string;
  title: string;
  published: string | null;
  special: string | null;
  /** Length as "m:ss", filled in by sync-bits. */
  length?: string;
};

export const bits: Bit[] = [
  { on: true, id: "eSk1K9_gYJ8", title: "Feeling left out 🥲", published: "2026-10-30", special: null },
  { on: true, id: "gvFltGv1X1Q", title: "October 28, 2026", published: "2026-10-28", special: null },
  { on: true, id: "KkNA9d2cdUI", title: "Lets Build Something for Yozana's Olive | Vibe Coding Sessions", published: "2026-08-16", special: null },
  { on: true, id: "v0zgQNtidpM", title: "Vibe Coding Sessions | Lets Build Something for Olive Skincare", published: "2026-08-16", special: null },
  { on: true, id: "_SFJZL-gMXU", title: "Vibe Coding Sessions | Lets Build Something for Olive Skincare", published: "2026-08-14", special: null },
  { on: true, id: "jSSa342cKvY", title: "There is a better way to do all this.", published: "2026-05-02", special: null },
  { on: true, id: "MBfkmWxDRj8", title: "Did you know we could do this? #civicduties #civicrights", published: "2026-05-01", special: null },
  { on: true, id: "DQiDTxJbQtU", title: "Vibe Coding SOLAMRI - Solana Tipping Platform for Creators with @superteamnp  | AI Coding Sessions", published: "2026-04-26", special: null },
  { on: true, id: "2HluWQN7Ix4", title: "Vibe Coding SOLAMRI - Solana Tipping Platform for Creators with @superteamnp  | AI Coding Sessions", published: "2026-04-25", special: null },
  { on: true, id: "0v3yD7_suZ8", title: "Sayad yestai hola…", published: "2026-04-05", special: null },
  { on: true, id: "tgc8fldzrKI", title: "Building my Website | AI Coding Sessions - 2", published: "2026-03-31", special: null },
  { on: true, id: "8reDXPh7WeE", title: "Building my Website | AI Coding Sessions", published: "2026-03-30", special: null },
  { on: true, id: "7uCV4rgVRso", title: "Nepali janata ko para", published: "2026-03-30", special: null },
  { on: true, id: "VKdMk18CUNc", title: "Corruption is good for economy", published: "2026-03-30", special: null },
  { on: true, id: "Ytutev-zMVE", title: "Aayush married a lawyer in April.", published: "2026-02-05", special: null },
  { on: true, id: "Qb05Duq8m1U", title: "It's My Show: Rabindra Dhant, Diwiz and Oshin", published: null, special: null },
  { on: true, id: "LItBaAg30Y4", title: "Nepal's Gen-Z Revolution", published: null, special: null },
  { on: true, id: "7DU8DNl3HHM", title: "Rappers vs Comedians", published: null, special: null },
  { on: true, id: "Ttwbda-mS08", title: "Rachana Gurung, Miss Nepal and the Flying Car", published: null, special: null },
];
