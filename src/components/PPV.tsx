import Image from "next/image";
import { ppvSpecials, sectionCopy } from "@/data/content";
import JoinButton from "./JoinButton";
import { btn } from "./fields";

/**
 * The uncut hour: the one dark, loud band on a light page, so it reads as an event.
 * Until it exists (ppv.link is null) it collects "notify me" signups and promises nothing else.
 */
export default function PPV() {
  const ppv = ppvSpecials[0];
  return (
    <section id="the-hour" className="relative w-full scroll-mt-16 overflow-hidden bg-ink text-paper">
      <div
        aria-hidden="true"
        className="absolute -right-40 top-1/2 h-[900px] w-[900px] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(200,16,46,0.45),rgba(200,16,46,0)_70%)]"
      />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-end gap-0 px-5 pt-20 md:grid-cols-[1.15fr_0.85fr] md:px-12 md:pt-0">
        <div className="flex flex-col items-start gap-6 md:py-32">
          <span className="rounded-full border border-accent-soft px-3 py-1 text-sm font-semibold text-accent-soft">
            {ppv.link ? ppv.title : sectionCopy.ppv.badge}
          </span>
          <h2 className="font-display text-[84px] leading-[0.85] sm:text-[120px] lg:text-[156px]">
            The hour,
            <br />
            <em className="text-accent-soft">uncut.</em>
          </h2>
          <p className="max-w-md text-lg leading-relaxed text-paper/85">{sectionCopy.ppv.description}</p>
          {ppv.link ? (
            <div className="flex items-center gap-5">
              <span className="font-display text-5xl">{ppv.price}</span>
              <a href={ppv.link} className={`${btn.primary} text-lg`}>
                {sectionCopy.ppv.cta}
              </a>
            </div>
          ) : (
            <JoinButton placement="ppv" className="text-lg">
              {sectionCopy.ppv.notifyCta}
            </JoinButton>
          )}
        </div>
        <div className="relative mx-auto mt-10 h-[460px] w-full max-w-xs md:mt-0 md:h-[680px] md:max-w-none">
          <Image
            src="/images/aayush-mic-red.webp"
            alt="Aayush with the mic raised above his head, mid-shout, printed in red halftone"
            fill
            sizes="(max-width: 768px) 80vw, 40vw"
            className="object-contain object-bottom"
          />
        </div>
      </div>
    </section>
  );
}
