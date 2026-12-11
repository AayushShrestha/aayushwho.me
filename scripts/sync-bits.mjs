// Adds new videos from the stand-up playlist to src/data/bits.ts.
// Keeps everything already set there (on, slug, title, about, special); new videos
// arrive ticked, with a slug from their title and an empty `about` to write.
//
//   npm run sync-bits                        # playlist RSS feed (up to 15 newest videos)
//   YOUTUBE_API_KEY=... npm run sync-bits    # YouTube Data API: every video, plus lengths
import { readFileSync, writeFileSync } from "node:fs";

const FILE = new URL("../src/data/bits.ts", import.meta.url);
const src = readFileSync(FILE, "utf8");
const PLAYLIST = src.match(/export const PLAYLIST = "([^"]+)"/)[1];

// The current list (our own file: plain object literals, so it evaluates as JS).
const start = src.indexOf("export const bits: Bit[] = [");
const arrayText = src.slice(src.indexOf("[", start), src.lastIndexOf("];") + 1);
const current = Function(`return ${arrayText.replace(/^\s*\/\/.*$/gm, "")}`)();
const byId = new Map(current.map((b) => [b.id, b]));

const clean = (t) => t.replace(/\s*\|.*$/, "").replace(/\s*ll\s*/gi, " ").trim();
const slugify = (t) =>
  clean(t).toLowerCase().normalize("NFKD").replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

let found = [];
const key = process.env.YOUTUBE_API_KEY;
if (key) {
  const api = async (path, params) => {
    const url = new URL(`https://www.googleapis.com/youtube/v3/${path}`);
    for (const [k, v] of Object.entries({ ...params, key })) url.searchParams.set(k, v);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${path}: ${res.status} ${await res.text()}`);
    return res.json();
  };
  let pageToken;
  do {
    const page = await api("playlistItems", { part: "snippet,contentDetails", playlistId: PLAYLIST, maxResults: "50", ...(pageToken ? { pageToken } : {}) });
    for (const it of page.items) {
      if (["Private video", "Deleted video"].includes(it.snippet.title)) continue;
      found.push({ id: it.contentDetails.videoId, title: it.snippet.title, published: (it.contentDetails.videoPublishedAt ?? it.snippet.publishedAt).slice(0, 10) });
    }
    pageToken = page.nextPageToken;
  } while (pageToken);
  for (let i = 0; i < found.length; i += 50) {
    const r = await api("videos", { part: "contentDetails", id: found.slice(i, i + 50).map((v) => v.id).join(",") });
    for (const v of r.items) {
      const [, h, m, s] = v.contentDetails.duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/).map((x) => Number(x ?? 0));
      const f = found.find((x) => x.id === v.id);
      if (f) f.length = `${h * 60 + m}:${String(s).padStart(2, "0")}`;
    }
  }
} else {
  const xml = await (await fetch(`https://www.youtube.com/feeds/videos.xml?playlist_id=${PLAYLIST}`)).text();
  for (const e of xml.split("<entry>").slice(1)) {
    const tag = (t) => e.match(new RegExp(`<${t}>([^<]*)</${t}>`))?.[1] ?? "";
    found.push({ id: tag("yt:videoId"), title: tag("title").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"'), published: tag("published").slice(0, 10) });
  }
}

let added = 0;
let lengths = 0;
for (const v of found) {
  const b = byId.get(v.id);
  if (b) {
    if (v.length && b.length !== v.length) {
      b.length = v.length;
      lengths++;
    }
    continue;
  }
  added++;
  byId.set(v.id, { on: true, id: v.id, slug: slugify(v.title), title: clean(v.title), about: "", published: v.published, special: null, ...(v.length ? { length: v.length } : {}) });
}

if (!added && !lengths) {
  console.log(`${found.length} videos in the playlist; nothing new.`);
  process.exit(0);
}
// Rewrites the list (comments inside it are dropped; the header is kept).
const all = [...byId.values()].sort((a, b) => b.published.localeCompare(a.published));
const entry = (b) =>
  `  {\n${Object.entries(b)
    .map(([k, v]) => `    ${k}: ${JSON.stringify(v)},`)
    .join("\n")}\n  },`;
writeFileSync(FILE, `${src.slice(0, start)}export const bits: Bit[] = [\n${all.map(entry).join("\n")}\n];\n`);
console.log(`${found.length} videos in the playlist; ${added} new.${added ? " Write their `about` in src/data/bits.ts." : ""}`);
