import { sectionCopy } from "@/data/content";
import type { Show } from "@/lib/biggame";
import { showDate, withContent } from "@/lib/url";
import JoinButton from "./JoinButton";
import { btn } from "./fields";

/** Shows come from Big Game (on sale only, with live badges); tickets open its checkout. */
const MAX = 8;

export default function Tours({ shows: all, allUrl }: { shows: Show[]; allUrl: string | null }) {
  const shows = all.slice(0, MAX);
  return (
    <section id="tours" className="w-full scroll-mt-20 border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-12">
        <div className="mb-10 md:mb-14">
          <h2 className="font-display text-5xl md:text-7xl">
            {sectionCopy.tours.heading} <em className="text-accent">{sectionCopy.tours.headingAccent}</em>
          </h2>
          <p className="mt-3 max-w-xl text-lg text-ink-soft">{sectionCopy.tours.subheading}</p>
        </div>

        <ul className="border-t border-ink">
          {shows.map((show) => (
            <li
              key={show.id}
              className="flex flex-col gap-4 border-b border-line py-5 md:flex-row md:items-center md:justify-between md:py-6"
            >
              <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:gap-10">
                <span className="w-28 shrink-0 text-sm font-semibold text-accent">{showDate(show.startsAt)}</span>
                <span className="font-display text-3xl md:text-4xl">{show.city ?? show.venue}</span>
                <span className="text-sm text-ink-soft">
                  {show.tour?.name ?? show.title} · {show.venue}
                </span>
              </div>
              <div className="flex items-center gap-4">
                {show.buyable && show.badge && <span className="text-sm font-semibold text-accent">{show.badge.text}</span>}
                {show.buyable && show.url ? (
                  <a href={withContent(show.url, "tours")} className={`${btn.primary} w-full md:w-auto`}>
                    Tickets
                  </a>
                ) : show.badge?.text === "Sold out" && show.url ? (
                  // Big Game's show page takes waitlist entries and holds freed seats for them (its 0062).
                  <>
                    <span className="text-sm text-ink-soft">Sold out</span>
                    <a href={withContent(show.url, "waitlist")} className={`${btn.outline} w-full md:w-auto`}>
                      {sectionCopy.tours.soldOutCta}
                    </a>
                  </>
                ) : (
                  <span className="text-sm text-ink-soft">{show.badge?.text ?? "Sold out"}</span>
                )}
              </div>
            </li>
          ))}
        </ul>

        {all.length > MAX && allUrl && (
          <a
            href={`${allUrl}/shows?utm_source=website&utm_medium=artist-site&utm_content=tours-all`}
            className={`${btn.link} mt-8 inline-block`}
          >
            See all {all.length} dates
          </a>
        )}

        {shows.length === 0 && (
          <div className="flex flex-col items-start gap-5 py-10">
            <p className="font-display text-3xl italic text-ink-soft">
              Nothing on sale right now. Get on the list and you&apos;ll hear it first.
            </p>
            <JoinButton placement="tours-empty">Get on the list</JoinButton>
          </div>
        )}

        {shows.length > 0 && (
          <p className="mt-8 text-ink-soft">
            {sectionCopy.tours.noCityText}{" "}
            <JoinButton placement="no-city" variant="link">
              {sectionCopy.tours.noCityCta}
            </JoinButton>
          </p>
        )}
      </div>
    </section>
  );
}
