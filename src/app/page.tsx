import Hero from "@/components/Hero";
import Tours from "@/components/Tours";
import Specials from "@/components/Specials";
import InnerCircleBar from "@/components/InnerCircleBar";
import Showcase from "@/components/Showcase";
import PPV from "@/components/PPV";
import Lnbf from "@/components/Lnbf";
import Footer from "@/components/Footer";
import Connectivity from "@/components/Connectivity";
import SignupDialog from "@/components/SignupDialog";
import { getSiteFeed, shortSignupFor, type Show } from "@/lib/biggame";
import { lnbf } from "@/data/content";
import { person, SITE } from "@/lib/bits";

// Shows come from Big Game; the page is rebuilt at most every 5 minutes.
export const revalidate = 300;

/** schema.org Events, so on-sale shows can appear in Google's event results. */
const eventLd = (s: Show) => ({
  "@context": "https://schema.org",
  "@type": "ComedyEvent",
  name: s.tour?.name ?? s.title,
  startDate: s.startsAt,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: {
    "@type": "Place",
    name: s.venue,
    address: { "@type": "PostalAddress", addressLocality: s.city ?? undefined, addressCountry: "NP" },
  },
  image: s.posterUrl ? [s.posterUrl] : undefined,
  performer: person,
  offers: s.url
    ? {
        "@type": "Offer",
        url: s.url,
        price: s.fromNpr ?? undefined,
        priceCurrency: "NPR",
        availability: s.buyable ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
      }
    : undefined,
});

const jsonLd = {
  "@context": "https://schema.org",
  ...person,
  alternateName: ["AayushWho", "आयुष श्रेष्ठ"],
  image: `${SITE}/images/aayush-lean.webp`,
  jobTitle: "Stand-up comedian",
  description:
    "Stand-up comedian from Kathmandu, Nepal. Co-founder of Comedy Tuk Tuk, the first stand-up comedy open mic in Nepal. Socio-political commentary with aloofness and silliness.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kathmandu",
    addressCountry: "NP",
  },
  sameAs: [
    "https://www.youtube.com/@AayushWho",
    "https://www.instagram.com/aayush_who/",
    "https://x.com/aayush_who",
    "https://www.facebook.com/AayushWho/",
    "https://www.tiktok.com/@aayush_who",
    "https://www.linkedin.com/in/aayush-who/",
    "https://www.imdb.com/name/nm13471336/",
  ],
};

export default async function Home() {
  const feed = await getSiteFeed();
  const shows = feed?.shows ?? [];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {shows.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(shows.slice(0, 30).map(eventLd)).replace(/</g, "\\u003c") }}
        />
      )}
      {/* Order for visitors who arrive from a video: who he is and the next show,
          then all dates, the clips, the list, the specials, the podcast. */}
      <main className="relative z-10 flex w-full flex-col selection:bg-accent selection:text-white">
        <Hero shows={shows} />
        <Tours shows={shows} allUrl={feed?.org.publicUrl ?? null} />
        <Showcase />
        <InnerCircleBar />
        <Specials tours={feed?.tours ?? []} />
        <Lnbf />
        <PPV />
        {/* Merch returns when it's real (component kept). */}
        <Connectivity />
      </main>
      <Footer />
      <SignupDialog
        settings={feed?.signup ?? null}
        short={shortSignupFor(feed, lnbf.consentVersion)}
        fallbackUrl={feed?.org.publicUrl ?? "https://tour.aayushwho.me"}
      />
    </>
  );
}
