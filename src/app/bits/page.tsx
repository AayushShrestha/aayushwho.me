import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import { liveBits, longDate, SITE, thumb } from "@/lib/bits";

export const metadata: Metadata = {
  title: "Nepali Stand-up Comedy Videos | Aayush Shrestha",
  description:
    "Nepali stand-up comedy by Aayush Shrestha, a comedian from Kathmandu. Full sets on surnames, momo, rappers, long distance and more.",
  alternates: { canonical: "/bits" },
};

export default function BitsIndex() {
  const all = liveBits();
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: all.map((b, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/${b.slug}`, name: b.title })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <main className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-20 pt-24 md:px-12 md:pt-32">
        <h1 className="font-display text-6xl leading-[0.9] md:text-8xl">
          Nepali stand-<em className="text-accent">up.</em>
        </h1>
        <p className="mt-4 max-w-xl text-lg text-ink-soft">Full sets, newest first.</p>
        <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {all.map((b) => (
            <li key={b.id}>
              <Link href={`/${b.slug}`} className="group flex flex-col gap-3">
                <span className="relative aspect-video w-full overflow-hidden rounded-2xl bg-paper-deep">
                  <Image src={thumb(b.id)} alt="" fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition group-hover:scale-[1.02]" />
                </span>
                <span className="font-display text-2xl leading-tight group-hover:text-accent">{b.title}</span>
                <span className="text-sm text-ink-soft">{longDate(b.published)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
