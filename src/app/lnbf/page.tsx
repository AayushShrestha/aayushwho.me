import type { Metadata } from "next";
import { Londrina_Solid } from "next/font/google";
import Image from "next/image";
import Footer from "@/components/Footer";
import { btn } from "@/components/fields";
import { Listen } from "@/components/Lnbf";
import LnbfTalk from "@/components/LnbfTalk";
import SignupDialog from "@/components/SignupDialog";
import { lnbf } from "@/data/content";
import { getSiteFeed } from "@/lib/biggame";

export const revalidate = 300;

// Closest to the lettering in the LNBF logo. Only this page loads it.
const londrina = Londrina_Solid({ variable: "--font-londrina", weight: "900", subsets: ["latin"] });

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

export default async function LnbfPage() {
  const feed = await getSiteFeed();
  return (
    <>
      <main className={`${londrina.variable} relative z-10 w-full bg-lnbf-blue text-ink`}>
        <section className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-5 pb-20 pt-24 text-center md:pt-28">
          <h1 className="sr-only">{lnbf.name}</h1>
          <div className="relative aspect-[1400/788] w-full max-w-2xl">
            <Image src="/images/lnbf-main.webp" alt="" fill priority sizes="(max-width: 768px) 95vw, 672px" className="object-contain" />
          </div>
          <p className="max-w-xl text-xl font-medium leading-relaxed">
            A podcast with {lnbf.hosts}. {lnbf.tagline}
          </p>
          <Listen placement="lnbf-page" />
        </section>

        <LnbfTalk />

        <section className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-5 pb-24 text-center">
          <h2 className="font-lnbf text-5xl uppercase leading-[0.9] md:text-7xl">{lnbf.share.heading}</h2>
          <p lang="ne-Latn" className="text-xl font-medium">{lnbf.share.ne}</p>
          <a href={`https://wa.me/?text=${encodeURIComponent(lnbf.share.message)}`} target="_blank" rel="noopener noreferrer" className={`${btn.dark} mt-2`}>
            {lnbf.share.cta}
          </a>
        </section>
      </main>
      <Footer />
      <SignupDialog settings={feed?.signup ?? null} fallbackUrl={feed?.org.publicUrl ?? "https://tour.aayushwho.me"} auto={false} />
    </>
  );
}
