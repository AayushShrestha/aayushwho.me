import Image from "next/image";
import { heroContent } from "@/data/content";
import type { Show } from "@/lib/biggame";
import NextShow from "./NextShow";
import JoinButton from "./JoinButton";

/** "Aayush who?" answered above the fold: a face, what he does, and the next show near you. */
export default function Hero({ shows }: { shows: Show[] }) {
  return (
    <section className="relative w-full overflow-hidden pt-24 md:pt-0">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-end gap-6 px-5 md:min-h-[min(820px,100dvh)] md:grid-cols-[1.1fr_0.9fr] md:px-12">
        <div className="flex flex-col gap-5 pb-2 md:pb-24 md:pt-32">
          {/* The answer is part of the heading: it's what people search for. */}
          <h1 className="flex flex-col gap-5">
            <span className="font-display text-[88px] leading-[0.86] sm:text-[120px] lg:text-[168px]">
              Aayush
              <br />
              <em className="text-accent">who?</em>
            </span>{" "}
            <span className="text-xl font-semibold md:text-2xl">{heroContent.identity}</span>
          </h1>
          <p className="-mt-3 max-w-lg text-lg leading-relaxed md:text-xl">{heroContent.line}</p>
          <NextShow shows={shows} placement="hero" noCity={heroContent.noCity} noCityCta={heroContent.noCityCta} />
          <div>
            <JoinButton placement="hero" variant="dark">
              {heroContent.primaryCTA.label}
            </JoinButton>
          </div>
        </div>
        <div className="relative mx-auto h-[56vh] w-full max-w-sm md:mx-0 md:h-[min(720px,88dvh)] md:max-w-none">
          <Image
            src="/images/aayush-lean.webp"
            alt="Aayush Shrestha leaning on a stool, looking at the camera with a half smile"
            fill
            priority
            sizes="(max-width: 768px) 90vw, 45vw"
            className="object-contain object-bottom"
          />
        </div>
      </div>
    </section>
  );
}
