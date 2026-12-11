import Link from "next/link";
import { lnbf } from "@/data/content";
import JoinButton from "./JoinButton";
import { btn } from "./fields";

/** The podcast, in one band. Platform links show up as they're set in content.ts. */
export default function Lnbf({ full = false }: { full?: boolean }) {
  const links = Object.entries(lnbf.links).filter(([, url]) => url) as [string, string][];
  const label: Record<string, string> = { youtube: "YouTube", spotify: "Spotify", instagram: "Instagram" };
  return (
    <section id="podcast" className="w-full scroll-mt-20 border-t border-line py-20 md:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 md:px-12">
        <span className="eyebrow">The podcast · {lnbf.short}</span>
        <h2 className="font-display text-6xl leading-[0.9] md:text-8xl">
          Let&apos;s Not Be <em className="text-accent">Friends.</em>
        </h2>
        <p className="max-w-2xl text-lg text-ink-soft">
          {lnbf.hosts}. {lnbf.tagline}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {links.length > 0 ? (
            links.map(([k, url]) => (
              <a key={k} href={url} target="_blank" rel="noopener noreferrer" className={btn.outline}>
                {label[k] ?? k}
              </a>
            ))
          ) : (
            <>
              <span className="font-display text-2xl italic">{lnbf.status}</span>
              <JoinButton placement="lnbf">{lnbf.launchCta}</JoinButton>
            </>
          )}
          {!full && (
            <Link href="/lnbf" className={`${btn.link} ml-2`}>
              About the show
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
