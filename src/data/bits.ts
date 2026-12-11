// Bits: Aayush's full stand-up videos, from the YouTube playlist
// "Aayush Shrestha Stand Up Comedy Performances" (PLAYLIST below). Each gets a page
// at aayushwho.me/<slug> (src/app/[bit]).
//
// on:      the checkbox. false hides the page (and drops it from the sitemap).
// slug:    the page address. Changing it breaks links already shared: don't, once it's out.
// title:   the title shown on the site (the YouTube title, minus "| Stand Up Comedy by…").
// about:   one or two sentences for the page and for Google. DRAFT: written from the
//          video's title and description; Aayush to edit.
// special: the show it's from (e.g. "Mujibaad"), when it is from one.
//
// `npm run sync-bits` adds new videos from the playlist and keeps everything set here.

export const PLAYLIST = "PLIHBTL55aRQh9-DommtIP1eh9wMa1NI7q";

export type Bit = {
  on: boolean;
  id: string;
  slug: string;
  title: string;
  about: string;
  published: string;
  special: string | null;
  /** "m:ss", filled in by sync-bits when it runs with a YouTube API key. */
  length?: string;
};

export const bits: Bit[] = [
  {
    on: true,
    id: "2kAc7Qwajb8",
    slug: "nepal-bans-porn-and-legalizes-weed",
    title: "Nepal Bans Porn and Legalizes Weed",
    about: "One-liners and bits that don't go anywhere, all in one place.",
    published: "2025-08-12",
    special: null,
  },
  {
    on: true,
    id: "HPlNNTz7o_Y",
    slug: "hridayendra-shah-milan-chakre-kavreli-samdhi",
    title: "Hridayendra Shah Vlog, Milan Chakre, and Kavreli Samdhi",
    about: "The Kavreli Samdhi trend, the arrest of Milan Chakre, and the cute era of Nepali gangsters.",
    published: "2025-08-05",
    special: null,
  },
  {
    on: true,
    id: "xNQ77VJvQVE",
    slug: "binod-chaudhary-does-not-want-you-to-get-rich",
    title: "Binod Chaudhary Does Not Want You to Get Rich",
    about: "Stand-up about Binod Chaudhary, from Table Muni Bata.",
    published: "2025-08-04",
    special: null,
  },
  {
    on: true,
    id: "WQgXFjLvJiw",
    slug: "pappu-construction-ra-anmol-kc",
    title: "Pappu Construction ra Anmol KC",
    about: "Stand-up about Pappu Construction and Anmol KC, from Table Muni Bata.",
    published: "2025-08-03",
    special: null,
  },
  {
    on: true,
    id: "7DU8DNl3HHM",
    slug: "rappers-vs-comedians",
    title: "Rappers vs Comedians: Nawaj, Jamesy, Jhola Beef Explained",
    about: "How the beef between Nawaj Ansari, Lil Jhola and Jamesy started, and how comedians got dragged into it.",
    published: "2025-07-29",
    special: null,
  },
  {
    on: true,
    id: "pAE294LtSIc",
    slug: "ma-ni-gaidinchhu-bidesh",
    title: "Ma ni gaidinchhu bidesh. Yetrai siti!!",
    about: "Stand-up about going abroad.",
    published: "2025-07-24",
    special: null,
  },
  {
    on: true,
    id: "Gmix3R0Q_TU",
    slug: "coldplay-concert-ceo-cheating-scandal",
    title: "CEO Cheating Scandal at Coldplay Concert",
    about: "Stand-up about the CEO caught on the Coldplay kiss cam, from the 21 July 2025 open mic at Mondays are Funny.",
    published: "2025-07-22",
    special: null,
  },
  {
    on: true,
    id: "uk6CftoViFI",
    slug: "newar-surnames-vs-bahun-surnames",
    title: "Newar Surnames vs Bahun Surnames",
    about: "Stand-up about Newar and Bahun surnames.",
    published: "2024-10-17",
    special: null,
  },
  {
    // Looks like the same bit as "Newar Surnames vs Bahun Surnames" (a reupload). Untick one?
    on: true,
    id: "huyUvGHGSBQ",
    slug: "newar-bahun-surnames",
    title: "Newar Bahun Surnames",
    about: "Stand-up about Newar and Bahun surnames (a reupload).",
    published: "2024-10-16",
    special: null,
  },
  {
    on: true,
    id: "Bla9a7uk6bE",
    slug: "australia-and-long-distance-relationship",
    title: "Australia and Long Distance Relationship",
    about: "Stand-up about Australia and long-distance relationships, from Comedy Circle's The Main Event at Moksh.",
    published: "2019-11-06",
    special: null,
  },
  {
    on: true,
    id: "5mSg2Uti-nU",
    slug: "momo-ra-biskut",
    title: "Momo ra Biskut",
    about: "Stand-up about Nepali food, from The StoryYellers' comedy specials.",
    published: "2019-03-18",
    special: null,
  },
  {
    on: true,
    id: "I9LQXie0ozE",
    slug: "break-up-between-nepal-and-india",
    title: "Break Up Between Nepal and India",
    about: "Stand-up about Nepal and India, from the thirteenth episode of Comedy Circle.",
    published: "2018-02-21",
    special: null,
  },
];
