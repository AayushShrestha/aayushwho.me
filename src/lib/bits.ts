import { bits, type Bit } from "@/data/bits";

export const SITE = "https://www.aayushwho.me";

/** schema.org Person. One @id everywhere, so search engines see one Aayush. */
export const person = { "@type": "Person", "@id": `${SITE}/#aayush`, name: "Aayush Shrestha", url: SITE };

/** Ticked bits, newest first. */
export const liveBits = () => bits.filter((b) => b.on).sort((a, b) => b.published.localeCompare(a.published));

export const bitBySlug = (slug: string) => liveBits().find((b) => b.slug === slug);

/** What to watch next: the same special first, then the newest of the rest. */
export function suggestionsFor(bit: Bit, n = 4) {
  const others = liveBits().filter((b) => b.id !== bit.id);
  const same = bit.special ? others.filter((b) => b.special === bit.special) : [];
  return [...same, ...others.filter((b) => !same.includes(b))].slice(0, n);
}

export const thumb = (id: string) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;

const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const longDate = (iso: string) => fmt.format(new Date(`${iso}T00:00:00Z`));

/** "4:12" → "PT4M12S" for schema.org. */
export function isoDuration(len?: string) {
  const m = len?.match(/^(\d+):(\d{2})$/);
  return m ? `PT${Number(m[1])}M${Number(m[2])}S` : undefined;
}
