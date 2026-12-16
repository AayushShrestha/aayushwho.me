import Image from "next/image";
import Link from "next/link";
import { lnbf } from "@/data/content";
import JoinButton from "./JoinButton";
import { btn } from "./fields";

const label: Record<string, string> = { youtube: "YouTube", spotify: "Spotify", instagram: "Instagram" };

/** Platform buttons as they're set in content.ts; until then, a "tell me when it's out" signup. */
export function Listen({ placement }: { placement: string }) {
  const links = Object.entries(lnbf.links).filter(([, url]) => url) as [string, string][];
  if (links.length)
    return (
      <div className="flex flex-wrap gap-3">
        {links.map(([k, url]) => (
          <a key={k} href={url} target="_blank" rel="noopener noreferrer" className={btn.dark}>
            {label[k] ?? k}
          </a>
        ))}
      </div>
    );
  return (
    <div className="flex flex-wrap items-center gap-4">
      <JoinButton placement={placement} variant="dark">
        {lnbf.launchCta}
      </JoinButton>
      <span className="font-semibold">{lnbf.status}</span>
    </div>
  );
}

/**
 * The podcast band on the homepage. Let's Not Be Friends wears its own identity
 * (docs/lnbf), not the site's: sky blue, the bubble logo, black text.
 */
export default function Lnbf() {
  return (
    <section id="podcast" className="w-full scroll-mt-16 bg-lnbf-blue text-ink">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-5 py-16 md:grid-cols-2 md:gap-14 md:px-12 md:py-20">
        <div className="relative aspect-[1400/788] w-full">
          <Image src="/images/lnbf-main.webp" alt={`${lnbf.name} logo: Yozana and Aayush, drawn`} fill sizes="(max-width: 768px) 90vw, 45vw" className="object-contain" />
        </div>
        <div className="flex flex-col items-start gap-5">
          <span className="text-sm font-bold uppercase tracking-wider">The podcast</span>
          <p className="text-xl font-medium leading-relaxed">
            A podcast with {lnbf.hosts}. {lnbf.tagline}
          </p>
          <Listen placement="lnbf" />
          <Link href="/lnbf" className="font-semibold underline underline-offset-4 decoration-2 hover:no-underline">
            Tell us what to talk about next
          </Link>
        </div>
      </div>
    </section>
  );
}
