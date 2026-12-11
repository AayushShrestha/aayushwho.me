import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import JoinButton from "@/components/JoinButton";
import NextShow from "@/components/NextShow";
import SignupDialog from "@/components/SignupDialog";
import { heroContent } from "@/data/content";
import { getSiteFeed } from "@/lib/biggame";
import { bitBySlug, isoDuration, liveBits, longDate, SITE, suggestionsFor, thumb } from "@/lib/bits";

// One static page per bit; anything else at the root is a real 404.
export const dynamicParams = false;
export const revalidate = 300;

export function generateStaticParams() {
  return liveBits().map((b) => ({ bit: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[bit]">): Promise<Metadata> {
  const bit = bitBySlug((await params).bit);
  if (!bit) return {};
  const title = `${bit.title} | Stand-up comedy by Aayush Shrestha`;
  const description = `${bit.about} Watch the full set by Aayush Shrestha, stand-up comedian from Kathmandu.`;
  return {
    title,
    description,
    alternates: { canonical: `/${bit.slug}` },
    openGraph: {
      type: "video.other",
      url: `${SITE}/${bit.slug}`,
      title,
      description,
      images: [{ url: thumb(bit.id), width: 480, height: 360, alt: bit.title }],
      videos: [{ url: `https://www.youtube.com/embed/${bit.id}` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [thumb(bit.id)] },
  };
}

export default async function BitPage({ params }: PageProps<"/[bit]">) {
  const bit = bitBySlug((await params).bit);
  if (!bit) notFound();
  const feed = await getSiteFeed();
  const next = suggestionsFor(bit);
  const placement = `bit-${bit.slug}`;

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: bit.title,
      description: bit.about,
      thumbnailUrl: [thumb(bit.id)],
      uploadDate: bit.published,
      duration: isoDuration(bit.length),
      embedUrl: `https://www.youtube.com/embed/${bit.id}`,
      contentUrl: `https://www.youtube.com/watch?v=${bit.id}`,
      genre: "Stand-up comedy",
      inLanguage: "ne",
      creator: { "@type": "Person", name: "Aayush Shrestha", url: SITE },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Aayush Shrestha", item: SITE },
        { "@type": "ListItem", position: 2, name: "Stand-up", item: `${SITE}/bits` },
        { "@type": "ListItem", position: 3, name: bit.title, item: `${SITE}/${bit.slug}` },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <main className="relative z-10 mx-auto w-full max-w-4xl px-5 pb-20 pt-24 md:px-12 md:pt-32">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-ink-soft">
          <Link href="/bits" className="hover:text-accent">
            Stand-up
          </Link>{" "}
          / <span>{bit.special ?? longDate(bit.published).split(" ").pop()}</span>
        </nav>
        <h1 className="font-display text-5xl leading-[0.95] md:text-7xl">{bit.title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-ink-soft">{bit.about}</p>

        <div className="mt-8 aspect-video w-full overflow-hidden rounded-2xl bg-ink">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${bit.id}?rel=0&modestbranding=1`}
            title={bit.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        </div>
        <p className="mt-3 text-sm text-ink-soft">
          Posted {longDate(bit.published)}
          {bit.length ? ` · ${bit.length}` : ""} ·{" "}
          <a href={`https://www.youtube.com/watch?v=${bit.id}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-accent">
            Watch on YouTube
          </a>
        </p>

        <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col gap-4 rounded-2xl border border-ink p-6">
            <h2 className="font-display text-4xl leading-none">
              Funnier in <em className="text-accent">the room.</em>
            </h2>
            <NextShow shows={feed?.shows ?? []} placement={placement} noCity={heroContent.noCity} noCityCta={heroContent.noCityCta} />
          </div>
          <div className="flex flex-col items-start gap-4 rounded-2xl bg-ink p-6 text-paper">
            <h2 className="font-display text-4xl leading-none">
              Get the next one <em className="text-accent-soft">first.</em>
            </h2>
            <p className="text-paper/80">A message when a new bit goes up, and tickets before anyone else when I&apos;m in your city.</p>
            <JoinButton placement={placement}>Get on the list</JoinButton>
          </div>
        </section>

        {next.length > 0 && (
          <section className="mt-16">
            <h2 className="font-display text-4xl md:text-5xl">Watch next</h2>
            <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {next.map((b) => (
                <li key={b.id}>
                  <Link href={`/${b.slug}`} className="group flex gap-4">
                    <span className="relative aspect-video w-36 shrink-0 overflow-hidden rounded-xl bg-paper-deep">
                      <Image src={thumb(b.id)} alt="" fill sizes="144px" className="object-cover" />
                    </span>
                    <span className="flex flex-col gap-1">
                      <span className="font-semibold leading-snug group-hover:text-accent">{b.title}</span>
                      <span className="text-sm text-ink-soft">{longDate(b.published)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/bits" className="mt-8 inline-block font-medium underline underline-offset-4 decoration-accent decoration-2 hover:text-accent">
              All stand-up
            </Link>
          </section>
        )}
      </main>
      <Footer />
      <SignupDialog settings={feed?.signup ?? null} fallbackUrl={feed?.org.publicUrl ?? "https://tour.aayushwho.me"} auto={false} />
    </>
  );
}
