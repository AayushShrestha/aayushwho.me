import type { Metadata } from "next";
import Lnbf from "@/components/Lnbf";
import Footer from "@/components/Footer";
import SignupDialog from "@/components/SignupDialog";
import { getSiteFeed } from "@/lib/biggame";
import { lnbf } from "@/data/content";

export const revalidate = 300;

export const metadata: Metadata = {
  title: `${lnbf.name} (${lnbf.short}) | Podcast with Aayush Shrestha and Yozana Magar`,
  description: `${lnbf.hosts}. ${lnbf.tagline}`,
  alternates: { canonical: "/lnbf" },
};

export default async function LnbfPage() {
  const feed = await getSiteFeed();
  return (
    <>
      <main className="relative z-10 w-full pt-16 md:pt-20">
        <Lnbf full />
      </main>
      <Footer />
      <SignupDialog settings={feed?.signup ?? null} fallbackUrl={feed?.org.publicUrl ?? "https://tour.aayushwho.me"} auto={false} />
    </>
  );
}
