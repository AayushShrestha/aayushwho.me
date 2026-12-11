import Image from "next/image";
import Link from "next/link";
import { bioPages, heroContent, lnbf, standUpVideos, type BioPlatform } from "@/data/content";
import { getSiteFeed } from "@/lib/biggame";
import NextShow from "./NextShow";
import JoinButton from "./JoinButton";
import SignupDialog from "./SignupDialog";
import Footer from "./Footer";
import { btn } from "./fields";

/**
 * The page behind the bio link on one platform. Built for a phone, for someone
 * who just watched a clip: who this is, the next show, the list, more clips.
 * Every button carries the platform as its placement, so Big Game can tell
 * Instagram from TikTok from YouTube.
 */
export default async function BioLanding({ from }: { from: BioPlatform }) {
  const feed = await getSiteFeed();
  const shows = feed?.shows ?? [];
  return (
    <>
      <main className="relative z-10 mx-auto flex w-full max-w-xl flex-col gap-10 px-5 pb-16 pt-24">
        <section className="grid grid-cols-[1fr_auto] items-end gap-4">
          <div className="flex flex-col gap-3">
            <span className="eyebrow">Found me on {bioPages[from].platform}?</span>
            <h1 className="font-display text-7xl leading-[0.86]">
              Aayush <em className="text-accent">who?</em>
            </h1>
            <p className="text-ink-soft">
              <strong className="font-semibold text-ink">{heroContent.identity}</strong> {heroContent.line}
            </p>
          </div>
          <div className="relative h-56 w-32">
            <Image src="/images/aayush-lean.webp" alt="Aayush Shrestha" fill priority sizes="128px" className="object-contain object-bottom" />
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <NextShow shows={shows} placement={from} noCity={heroContent.noCity} noCityCta={heroContent.noCityCta} />
          {shows.length > 1 && (
            <Link href="/#tours" className={`${btn.link} self-start`}>
              All {shows.length} dates
            </Link>
          )}
        </section>

        <section className="flex flex-col items-start gap-3 rounded-2xl bg-ink p-6 text-paper">
          <h2 className="font-display text-4xl leading-none">
            Tickets before <em className="text-accent-soft">everyone else.</em>
          </h2>
          <p className="text-paper/80">Tickets 48 hours early, and a heads-up when I&apos;m in your city. Nothing else.</p>
          <JoinButton placement={from}>Get on the list</JoinButton>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="font-display text-4xl">Watch more</h2>
          <div className="grid grid-cols-2 gap-4">
            {standUpVideos.map((v) => (
              <a
                key={v.id}
                href={`https://www.youtube.com/watch?v=${v.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col gap-2"
              >
                <span className="relative aspect-video overflow-hidden rounded-xl bg-paper-deep">
                  <Image src={`https://img.youtube.com/vi/${v.id}/hqdefault.jpg`} alt="" fill sizes="45vw" className="object-cover" />
                </span>
                <span className="text-sm font-medium leading-snug">{v.title}</span>
              </a>
            ))}
          </div>
        </section>

        <Link href="/lnbf" className="flex items-center gap-4 rounded-2xl bg-lnbf-blue p-4 text-ink">
          <span className="relative h-20 w-32 shrink-0">
            <Image src="/images/lnbf-short.webp" alt="" fill sizes="128px" className="object-contain" />
          </span>
          <span className="flex flex-col">
            <span className="font-bold">{lnbf.name}</span>
            <span className="text-sm">The podcast with Yozana. {lnbf.status}</span>
          </span>
        </Link>
      </main>
      <Footer />
      <SignupDialog settings={feed?.signup ?? null} fallbackUrl={feed?.org.publicUrl ?? "https://tour.aayushwho.me"} auto={false} />
    </>
  );
}
