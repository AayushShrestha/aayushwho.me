"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { standUpVideos, sectionCopy } from "@/data/content";
import JoinButton from "./JoinButton";
import { btn } from "./fields";

export default function Showcase() {
  const [active, setActive] = useState(standUpVideos[0]);

  return (
    <section id="showcase" className="w-full scroll-mt-20 border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-12">
        <div className="mb-10">
          <h2 className="font-display text-5xl md:text-7xl">
            {sectionCopy.showcase.standUpHeading} <em className="text-accent">{sectionCopy.showcase.standUpHeadingAccent}</em>
          </h2>
          <p className="mt-3 text-lg text-ink-soft">{sectionCopy.showcase.standUpSubheading}</p>
        </div>

        <div className="aspect-video w-full overflow-hidden rounded-2xl bg-ink">
          <iframe
            key={active.id}
            src={`https://www.youtube-nocookie.com/embed/${active.id}?rel=0&modestbranding=1`}
            title={active.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        </div>

        <div className="mt-5 mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h3 className="font-display text-3xl md:text-4xl">{active.title}</h3>
          <div className="flex shrink-0 items-center gap-4">
            <span className="font-display text-2xl italic text-ink-soft">{sectionCopy.showcase.afterVideo}</span>
            <JoinButton placement="showcase">{sectionCopy.showcase.afterVideoCta}</JoinButton>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {standUpVideos.map((v) => {
            const on = v.id === active.id;
            return (
              <button
                key={v.id}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setActive(v);
                  document.getElementById("showcase")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group flex flex-col gap-2 text-left"
              >
                <span
                  className={`relative aspect-video w-full overflow-hidden rounded-xl transition ${
                    on ? "ring-2 ring-accent ring-offset-2 ring-offset-paper" : "opacity-85 group-hover:opacity-100"
                  }`}
                >
                  <Image
                    src={`https://img.youtube.com/vi/${v.id}/hqdefault.jpg`}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover"
                  />
                </span>
                <span className="text-sm font-medium leading-snug">{v.title}</span>
              </button>
            );
          })}
        </div>

        <p className="mt-12 border-t border-line pt-6 text-ink-soft">
          <Link href="/bits" className={btn.link}>
            All stand-up
          </Link>
          {" · "}
          {sectionCopy.showcase.youtubeNudge}{" "}
          <a href="https://www.youtube.com/@AayushWho" target="_blank" rel="noopener noreferrer" className={btn.link}>
            Subscribe on YouTube
          </a>
        </p>
      </div>
    </section>
  );
}
