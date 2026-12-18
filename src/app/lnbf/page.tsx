import type { Metadata } from "next";
import { Londrina_Solid } from "next/font/google";
import Footer from "@/components/Footer";
import { btn } from "@/components/fields";
import { Listen } from "@/components/Lnbf";
import LnbfLogo from "@/components/LnbfLogo";
import LnbfTalk from "@/components/LnbfTalk";
import LnbfTeams from "@/components/LnbfTeams";
import SignupDialog from "@/components/SignupDialog";
import SocialIcon from "@/components/SocialIcon";
import { lnbf } from "@/data/content";
import { getSiteFeed, shortSignupFor, type SiteFeed } from "@/lib/biggame";

export const revalidate = 300;

// Closest to the lettering in the LNBF logo. Only this page loads it.
const londrina = Londrina_Solid({ variable: "--font-londrina", weight: "900", subsets: ["latin"] });

const bigHeading = "font-lnbf text-5xl uppercase leading-[0.9] text-balance md:text-7xl";
const bigButton = "inline-flex min-h-16 items-center justify-center gap-3 rounded-full px-8 py-4 text-xl font-bold transition-colors";
const external = { target: "_blank", rel: "noopener noreferrer" };

const title = `${lnbf.name} (${lnbf.short}) | Podcast with Aayush Shrestha and Yozana Magar`;
const description = `A podcast with ${lnbf.hosts}. ${lnbf.tagline} Tell us what to talk about, who to have on, or your own story.`;
const image = { url: "/images/lnbf-og.jpg", width: 1200, height: 630, alt: `${lnbf.name} logo: Yozana and Aayush, drawn` };

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/lnbf" },
  openGraph: { type: "website", url: "/lnbf", title: lnbf.name, description, images: [image] },
  twitter: { card: "summary_large_image", title: lnbf.name, description, images: [image.url] },
};

/** Team Aayush's share of everyone who picked a side; 50 until enough have. */
function aayushShare(feed: SiteFeed | null) {
  const a = feed?.tagCounts?.["lnbf-team-aayush"] ?? 0;
  const y = feed?.tagCounts?.["lnbf-team-yozana"] ?? 0;
  return a + y < lnbf.teams.minPicks ? 50 : Math.round((a / (a + y)) * 100);
}

export default async function LnbfPage() {
  const feed = await getSiteFeed("lnbf-team-");
  const short = shortSignupFor(feed, lnbf.consentVersion);
  return (
    <>
      <main className={`${londrina.variable} relative z-10 w-full bg-lnbf-blue text-ink`}>
        <section className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-5 pb-20 pt-24 text-center md:pt-28">
          <h1 className="sr-only">{lnbf.name}</h1>
          <div className="relative aspect-[1400/788] w-full max-w-2xl">
            <LnbfLogo sizes="(max-width: 768px) 95vw, 672px" />
          </div>
          <p className="max-w-xl text-xl font-medium leading-relaxed">
            A podcast with {lnbf.hosts}. {lnbf.tagline}
          </p>
          <a href={lnbf.subscribe.url} {...external} className={`${bigButton} bg-lnbf-red text-white hover:bg-ink`}>
            <SocialIcon icon="youtube" className="h-7 w-7" />
            {lnbf.subscribe.cta}
          </a>
          <div className="[&>div]:justify-center">
            <Listen placement="lnbf-page" />
          </div>
        </section>

        {short && <LnbfTeams aayushShare={aayushShare(feed)} />}

        <LnbfTalk />

        <section className="mx-auto w-full max-w-5xl px-5 pb-20 md:px-12">
          <div className="flex flex-col items-center gap-4 rounded-[2.5rem] bg-lnbf-red px-6 py-14 text-center text-white md:py-20">
            <h2 className={bigHeading}>{lnbf.subscribe.heading}</h2>
            <p lang="ne-Latn" className="text-xl font-bold">{lnbf.subscribe.ne}</p>
            <a href={lnbf.subscribe.url} {...external} className={`${bigButton} mt-3 bg-white text-ink hover:bg-ink hover:text-white`}>
              <SocialIcon icon="youtube" className="h-7 w-7" />
              {lnbf.subscribe.cta}
            </a>
          </div>
        </section>

        <section className="mx-auto flex max-w-5xl flex-col items-center px-5 pb-20 text-center md:px-12">
          <h2 className={bigHeading}>{lnbf.social.heading}</h2>
          <p lang="ne-Latn" className="mt-3 text-xl font-medium">{lnbf.social.ne}</p>
          <div className="mt-8 flex w-full flex-wrap justify-center gap-5">
            {lnbf.social.hosts
              .filter((h) => h.links.length > 0)
              .map((h) => (
                <div key={h.name} className="flex w-full flex-col items-center gap-4 rounded-3xl bg-white px-4 py-8 md:max-w-md md:flex-1">
                  <h3 className="font-lnbf text-4xl uppercase leading-none">{h.name}</h3>
                  <ul className="flex flex-wrap justify-center gap-2">
                    {h.links.map((l) => (
                      <li key={l.platform}>
                        <a href={l.href} {...external} aria-label={`${h.name} on ${l.platform}`} title={l.platform} className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white transition-colors hover:bg-lnbf-red">
                          <SocialIcon icon={l.icon} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </section>

        <section className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-5 pb-24 text-center">
          <h2 className={bigHeading}>{lnbf.share.heading}</h2>
          <p lang="ne-Latn" className="text-xl font-medium">{lnbf.share.ne}</p>
          <a href={`https://wa.me/?text=${encodeURIComponent(lnbf.share.message)}`} {...external} className={`${btn.dark} mt-2`}>
            {lnbf.share.cta}
          </a>
        </section>
      </main>
      <Footer />
      <SignupDialog settings={feed?.signup ?? null} short={short} fallbackUrl={feed?.org.publicUrl ?? "https://tour.aayushwho.me"} auto={false} />
    </>
  );
}
