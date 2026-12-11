import type { Metadata } from "next";
import BioLanding from "@/components/BioLanding";

export const revalidate = 300;
// A landing page for the bio link, not a page to rank: keep it out of search.
export const metadata: Metadata = { title: "Aayush Shrestha | Stand-up comedian", robots: { index: false } };

export default function Page() {
  return <BioLanding from="yt" />;
}
