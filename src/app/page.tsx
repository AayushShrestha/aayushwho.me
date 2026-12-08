import Hero from "@/components/Hero";
import Tours from "@/components/Tours";
import Specials from "@/components/Specials";
import InnerCircleBar from "@/components/InnerCircleBar";
import Showcase from "@/components/Showcase";
import PPV from "@/components/PPV";
import Connectivity from "@/components/Connectivity";
import SignupDialog from "@/components/SignupDialog";
import { getSiteFeed, type Show, type SiteFeed } from "@/lib/biggame";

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
  performer: { "@type": "Person", name: "Aayush Shrestha" },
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
  "@type": "Person",
  name: "Aayush Shrestha",
  alternateName: "AayushWho",
  url: "https://aayushwho.me",
  jobTitle: "Stand-Up Comedian",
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
  ],
};

/** What the hero announces: the first tour with dates on sale, else the next buyable show. */
function onSale(feed: SiteFeed | null) {
  const tour = feed?.tours.find((t) => t.upcomingDates > 0 && t.url);
  if (tour?.url) return { name: tour.name, url: `${tour.url}&utm_content=hero` };
  const show = feed?.shows.find((s) => s.buyable && s.url);
  if (show?.url) return { name: show.tour?.name ?? show.title, url: `${show.url}&utm_content=hero` };
  return null;
}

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
      <main className="flex min-h-dvh flex-col items-center bg-club-black selection:bg-club-red selection:text-white relative z-10 w-full">
      <Hero onSale={onSale(feed)} />
      <Tours shows={shows} allUrl={feed?.org.publicUrl ?? null} />
      <Specials tours={feed?.tours ?? []} />
      <InnerCircleBar />
      <Showcase />
      <PPV />
      {/* Merch returns when it's real (component kept). */}
      <Connectivity />
      </main>
      <SignupDialog
        settings={feed?.signup ?? null}
        fallbackUrl={feed?.org.publicUrl ?? "https://tour.aayushwho.me"}
      />
    </>
  );
}
