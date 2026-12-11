// Adds every upload on youtube.com/@AayushWho to src/data/bits.ts.
// Keeps the `on` ticks and `special` you've set; new videos arrive ticked.
// Usage: YOUTUBE_API_KEY=... npm run sync-bits   (YouTube Data API v3 key)
import { readFileSync, writeFileSync } from "node:fs";

const HANDLE = "AayushWho";
const FILE = new URL("../src/data/bits.ts", import.meta.url);
const key = process.env.YOUTUBE_API_KEY;
if (!key) {
  console.error("Set YOUTUBE_API_KEY (Google Cloud → APIs → YouTube Data API v3 → Credentials).");
  process.exit(1);
}

const api = async (path, params) => {
  const url = new URL(`https://www.googleapis.com/youtube/v3/${path}`);
  for (const [k, v] of Object.entries({ ...params, key })) url.searchParams.set(k, v);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${path}: ${res.status} ${await res.text()}`);
  return res.json();
};

const ch = await api("channels", { part: "contentDetails", forHandle: HANDLE });
const uploads = ch.items?.[0]?.contentDetails?.relatedPlaylists?.uploads;
if (!uploads) throw new Error(`No channel for @${HANDLE}`);

const videos = [];
let pageToken;
do {
  const page = await api("playlistItems", { part: "snippet", playlistId: uploads, maxResults: "50", ...(pageToken ? { pageToken } : {}) });
  for (const it of page.items) {
    const s = it.snippet;
    if (s.title === "Private video" || s.title === "Deleted video") continue;
    videos.push({ id: s.resourceId.videoId, title: s.title, published: s.publishedAt.slice(0, 10) });
  }
  pageToken = page.nextPageToken;
} while (pageToken);

// ISO 8601 durations ("PT4M12S") → "4:12".
const lengths = {};
for (let i = 0; i < videos.length; i += 50) {
  const batch = videos.slice(i, i + 50).map((v) => v.id).join(",");
  const r = await api("videos", { part: "contentDetails", id: batch });
  for (const v of r.items) {
    const [, h = 0, m = 0, s = 0] = v.contentDetails.duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/).map((x) => Number(x ?? 0));
    const mm = h * 60 + m;
    lengths[v.id] = `${mm}:${String(s).padStart(2, "0")}`;
  }
}

// Keep what's already decided in the file.
const src = readFileSync(FILE, "utf8");
const kept = {};
for (const m of src.matchAll(/\{ on: (true|false), id: "([^"]+)"[^\n]*?special: (null|"[^"]*")/g)) {
  kept[m[2]] = { on: m[1] === "true", special: JSON.parse(m[3]) };
}

const seen = new Set();
const lines = [];
for (const v of videos) {
  seen.add(v.id);
  const k = kept[v.id] ?? { on: true, special: null };
  lines.push(
    `  { on: ${k.on}, id: ${JSON.stringify(v.id)}, title: ${JSON.stringify(v.title)}, published: "${v.published}", special: ${JSON.stringify(k.special)}, length: "${lengths[v.id] ?? ""}" },`,
  );
}
// Entries no longer on the channel (or on another channel) stay, unticked choices included.
for (const m of src.matchAll(/^ {2}\{ on: .*id: "([^"]+)".*\},$/gm)) if (!seen.has(m[1])) lines.push(m[0]);

const head = src.slice(0, src.indexOf("export const bits"));
writeFileSync(FILE, `${head}export const bits: Bit[] = [\n${lines.join("\n")}\n];\n`);
console.log(`${videos.length} uploads; ${videos.filter((v) => !kept[v.id]).length} new.`);
