/** Adds utm_content to a Big Game link, so Big Game reports which part of the site sold the ticket. */
export const withContent = (url: string, content: string) =>
  `${url}${url.includes("?") ? "&" : "?"}utm_content=${encodeURIComponent(content)}`;

const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kathmandu", day: "numeric", month: "short" });
const fmtYear = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kathmandu", day: "numeric", month: "short", year: "numeric" });

/** "17 Jan" (or "17 Jan 2028" when it isn't this year). */
export function showDate(iso: string) {
  const d = new Date(iso);
  return d.getFullYear() === new Date().getFullYear() ? fmt.format(d) : fmtYear.format(d);
}
