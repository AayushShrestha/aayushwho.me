import Image from "next/image";
import { specialsList, sectionCopy } from "@/data/content";
import type { Tour } from "@/lib/biggame";
import { withContent } from "@/lib/url";
import JoinButton from "./JoinButton";
import { btn } from "./fields";

const norm = (t: string) => t.toLowerCase().replace(/[^a-z0-9]/g, "");

/** A special links to its Big Game tour (matched by name) when it has dates on sale. */
const tourFor = (title: string, tours: Tour[]) =>
  tours.find((t) => [t.name, t.showTitle].some((n) => norm(n).includes(norm(title))));

export default function Specials({ tours = [] }: { tours?: Tour[] }) {
  return (
    <section id="specials" className="w-full scroll-mt-20 border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-12">
        <div className="mb-10 md:mb-14">
          <h2 className="font-display text-5xl md:text-7xl">
            {sectionCopy.specials.heading} <em className="text-accent">{sectionCopy.specials.headingAccent}</em>
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft">{sectionCopy.specials.subheading}</p>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
          {specialsList.map((special) => {
            const t = tourFor(special.title, tours);
            return (
              <article key={special.title} className="flex flex-col gap-4">
                <div
                  className={`relative aspect-[4/5] w-full overflow-hidden rounded-2xl ${
                    special.imageFit === "contain" ? "bg-[linear-gradient(#3a506f,#98748f)]" : "bg-ink"
                  }`}
                >
                  {special.imagePath ? (
                    <Image
                      src={special.imagePath}
                      alt={`${special.title} poster`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={special.imageFit === "contain" ? "object-contain" : "object-cover"}
                    />
                  ) : (
                    // No poster yet: the title, set large, instead of someone else's poster.
                    <div className="flex h-full flex-col justify-between p-6 text-paper">
                      <span className="text-sm font-medium text-paper/70">Stand-up special</span>
                      <span className="font-display text-6xl leading-[0.9]">{special.title}</span>
                    </div>
                  )}
                  {t?.url && (
                    <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-sm font-semibold text-white">
                      On sale
                    </span>
                  )}
                </div>
                <h3 className="font-display text-4xl leading-none">{special.title}</h3>
                <p className="leading-relaxed text-ink-soft">{special.description}</p>
                {t?.url ? (
                  <a href={withContent(t.url, "specials")} className={`${btn.link} self-start`}>
                    {t.upcomingDates} {t.upcomingDates === 1 ? "date" : "dates"} on sale
                  </a>
                ) : (
                  <JoinButton placement="specials" variant="link" className="self-start">
                    {sectionCopy.specials.notifyCta}
                  </JoinButton>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
