// Big Game is the source of truth for shows and leads (Big Game decision 0059).
// Server-side only: the API key never reaches the browser.

export type Badge = { text: string; tone: "hot" | "info" | "muted" } | null;

export type Show = {
  id: string;
  slug: string;
  title: string;
  tour: { slug: string; name: string } | null;
  city: string | null;
  venue: string;
  startsAt: string;
  doorsAt: string | null;
  fromNpr: number | null;
  buyable: boolean;
  badge: Badge;
  posterUrl: string | null;
  url: string | null;
};

export type Tour = {
  slug: string;
  name: string;
  showTitle: string;
  description: string;
  posterUrl: string | null;
  url: string | null;
  upcomingDates: number;
};

export type SignupSettings = {
  consentVersion: string;
  consentText: string;
  cities: { code: string; name: string }[];
  countries: { code: string; name: string }[];
  /** People on the early-access list. Optional: older Big Game versions don't send it. */
  listSize?: number | null;
};

/** "3,200+" for a list worth showing off; null while it's too small to help. */
export function listSizeLabel(n: number | null | undefined): string | null {
  if (!n || n < 500) return null;
  const step = n < 10_000 ? 100 : 1_000;
  return `${(Math.floor(n / step) * step).toLocaleString("en-US")}+`;
}

/** The short signup's frozen wording (email or phone, no city; Big Game 0065). */
export type ShortSignup = { consentVersion: string; consentText: string };

export type SiteFeed = {
  org: { name: string; publicUrl: string | null };
  signup: SignupSettings | null;
  /** Frozen wordings by version. Optional: older Big Game versions don't send it. */
  shortSignup?: Record<string, string> | null;
  /** Contacts per tag, only when asked for with a prefix. */
  tagCounts?: Record<string, number>;
  shows: Show[];
  tours: Tour[];
  generatedAt: string;
};

const base = () => process.env.BIG_GAME_URL?.replace(/\/$/, "");
const key = () => process.env.BIG_GAME_API_KEY;

/**
 * Shows, tours and signup settings. Cached for 5 minutes; null if Big Game is
 * unreachable. `tagPrefix` adds contact counts per tag (e.g. the LNBF teams).
 */
export async function getSiteFeed(tagPrefix?: string): Promise<SiteFeed | null> {
  if (!base() || !key()) return null;
  try {
    const query = tagPrefix ? `?tags=${encodeURIComponent(tagPrefix)}` : "";
    const res = await fetch(`${base()}/api/v1/site${query}`, {
      headers: { Authorization: `Bearer ${key()}` },
      next: { revalidate: 300, tags: ["biggame"] },
    });
    if (!res.ok) return null;
    return (await res.json()) as SiteFeed;
  } catch {
    return null;
  }
}

/** The wording for a short signup, if Big Game offers this version. */
export function shortSignupFor(feed: SiteFeed | null, version: string): ShortSignup | null {
  const text = feed?.shortSignup?.[version];
  return feed?.signup && text ? { consentVersion: version, consentText: text } : null;
}

/** POST to Big Game. Returns the status and parsed body (or a 502 when unreachable). */
export async function postToBigGame(path: "signups" | "inquiries", body: Record<string, unknown>) {
  if (!base() || !key()) return { status: 503, body: { error: "Not configured" } };
  try {
    const res = await fetch(`${base()}/api/v1/${path}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key()}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    return { status: res.status, body: (await res.json().catch(() => ({}))) as Record<string, unknown> };
  } catch {
    return { status: 502, body: { error: "Unreachable" } };
  }
}

/** The visitor's IP, forwarded so Big Game can rate-limit per person (it stores only a hash). */
export function clientIp(request: Request) {
  return (
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    undefined
  );
}

/** Tracked link codes per placement (Big Game → Links), e.g. {"popup":"ab12cd34"}. */
export function linkFor(placement: string): string | undefined {
  try {
    const map = JSON.parse(process.env.BIG_GAME_LINKS ?? "{}") as Record<string, string>;
    // Bit pages share one code ("bits"; the bit itself travels in utm_content on tickets),
    // and so do the buttons on the podcast page ("lnbf").
    if (map[placement]) return map[placement];
    if (placement.startsWith("bit-")) return map.bits;
    if (placement.startsWith("lnbf-")) return map.lnbf;
    return undefined;
  } catch {
    return undefined;
  }
}
