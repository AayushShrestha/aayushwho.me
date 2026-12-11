import type { Show } from "./biggame";

export type Geo = { city: string | null; country: string | null };

const norm = (s: string | null | undefined) => (s ?? "").toLowerCase().replace(/[^a-z]/g, "");

/**
 * The show to put in front of a visitor: one in their city if there is one,
 * otherwise (in Nepal, or location unknown) the next buyable show. Abroad with
 * no show in their city: none, so the hero asks where to come instead.
 */
export function nearestShow(shows: Show[], geo: Geo | null): { show: Show | null; local: boolean } {
  const buyable = shows.filter((s) => s.buyable && s.url);
  const city = norm(geo?.city);
  if (city) {
    const here = buyable.find((s) => norm(s.city) === city);
    if (here) return { show: here, local: true };
  }
  if (geo?.country && geo.country !== "NP") return { show: null, local: false };
  return { show: buyable[0] ?? null, local: false };
}
