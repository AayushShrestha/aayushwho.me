import Image from "next/image";
import { ppvSpecials, sectionCopy } from "@/data/content";
import JoinButton from "./JoinButton";
import { btn } from "./fields";

/** The uncut hour. Until it exists (ppv.link is null) this collects "notify me" signups and promises nothing else. */
export default function PPV() {
  const ppv = ppvSpecials[0];
  return (
    <section id="the-hour" className="w-full scroll-mt-20 border-t border-line py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 md:grid-cols-2 md:px-12">
        <div className="relative mx-auto h-[420px] w-full max-w-sm md:h-[520px]">
          <Image
            src="/images/aayush-mic.webp"
            alt="Aayush with the mic raised above his head, mid-shout"
            fill
            sizes="(max-width: 768px) 80vw, 40vw"
            className="object-contain object-bottom"
          />
        </div>
        <div className="flex flex-col items-start gap-5">
          <span className="rounded-full border border-accent px-3 py-1 text-sm font-semibold text-accent">
            {ppv.link ? ppv.title : sectionCopy.ppv.badge}
          </span>
          <h2 className="font-display text-5xl leading-none md:text-7xl">{sectionCopy.ppv.heading}</h2>
          <p className="text-lg leading-relaxed text-ink-soft">{sectionCopy.ppv.description}</p>
          {ppv.link ? (
            <div className="flex items-center gap-5">
              <span className="font-display text-4xl">{ppv.price}</span>
              <a href={ppv.link} className={btn.primary}>
                {sectionCopy.ppv.cta}
              </a>
            </div>
          ) : (
            <JoinButton placement="ppv">{sectionCopy.ppv.notifyCta}</JoinButton>
          )}
        </div>
      </div>
    </section>
  );
}
