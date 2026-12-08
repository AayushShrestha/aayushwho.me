"use client";

import { motion } from "framer-motion";
import { sectionCopy } from "@/data/content";
import type { Show } from "@/lib/biggame";
import { openSignup } from "./SignupDialog";

const fmtDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kathmandu",
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));

const withPlacement = (url: string, content = "tours") => `${url}${url.includes("?") ? "&" : "?"}utm_content=${content}`;

/** Shows come from Big Game (on sale only, with live badges); tickets open its checkout. */
const MAX = 8;

export default function Tours({ shows: all, allUrl }: { shows: Show[]; allUrl: string | null }) {
  const shows = all.slice(0, MAX);
  return (
    <section id="tours" className="relative w-full py-24 md:py-32 bg-club-black overflow-hidden border-t border-club-blue/20">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-20 text-center"
        >
          <h2 className="font-heading text-4xl md:text-6xl text-club-gray-light uppercase">
            {sectionCopy.tours.heading} <span className="text-club-red">{sectionCopy.tours.headingAccent}</span>
          </h2>
          <p className="mt-4 text-xl font-light text-club-gray-light/60">
            {sectionCopy.tours.subheading}
          </p>
        </motion.div>

        {/* Tour List Layout */}
        <div className="flex flex-col border-t border-club-gray">
          {shows.map((show, idx) => (
            <motion.div
              key={show.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group flex flex-col md:flex-row md:items-center justify-between py-6 md:py-8 border-b border-club-gray hover:bg-club-gray/20 transition-colors px-4 md:px-8"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-12 w-full md:w-auto mb-4 md:mb-0">
                {/* Date */}
                <div className="w-40">
                  <span className="font-heading text-xl text-club-red tracking-wider">{fmtDate(show.startsAt)}</span>
                </div>
                {/* Location */}
                <div className="flex flex-col">
                  <span className="text-2xl md:text-3xl text-club-red font-heading tracking-widest uppercase mb-1">
                    {show.tour?.name ?? show.title}
                  </span>
                  <span className="text-lg md:text-xl font-serif text-club-gray-light font-bold">
                    {show.city ?? show.venue}
                  </span>
                  <span className="text-club-gray-light/50 font-light mt-1">
                    {show.venue}
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 mt-6 md:mt-0 w-full md:w-auto">
                {show.buyable && show.badge && (
                  <span className="text-club-blue uppercase tracking-widest text-xs font-bold animate-pulse">
                    {show.badge.text}
                  </span>
                )}
                {!show.buyable || !show.url ? (
                  show.badge?.text === "Sold out" && show.url ? (
                    // Big Game's show page takes waitlist entries and holds freed seats for them (its 0062).
                    <>
                      <span className="text-club-gray-light/40 uppercase tracking-widest text-xs font-bold">Sold out</span>
                      <a
                        href={withPlacement(show.url, "waitlist")}
                        className="w-full md:w-auto text-center px-8 py-4 md:py-3 border border-club-red text-club-red hover:bg-club-red hover:text-white font-heading uppercase tracking-widest transition-colors"
                      >
                        {sectionCopy.tours.soldOutCta}
                      </a>
                    </>
                  ) : (
                    <span className="w-full md:w-auto text-center px-8 py-4 md:py-3 border border-club-gray-light/20 text-club-gray-light/40 font-heading uppercase tracking-widest">
                      {show.badge?.text ?? "Sold out"}
                    </span>
                  )
                ) : (
                  <a href={withPlacement(show.url)} className="w-full md:w-auto text-center px-8 py-4 md:py-3 bg-club-red hover:bg-club-red-dark text-white font-heading uppercase tracking-widest transition-colors shadow-lg shadow-club-black">
                    Tickets
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
        
        {all.length > MAX && allUrl && (
          <div className="mt-8 text-center">
            <a href={`${allUrl}/shows?utm_source=website&utm_medium=artist-site&utm_content=tours-all`} className="font-heading uppercase tracking-widest text-club-red hover:text-white transition-colors">
              See all {all.length} dates →
            </a>
          </div>
        )}

        {shows.length === 0 && (
          <div className="text-center py-20 space-y-6">
            <p className="text-club-gray-light/40 italic text-xl">
              Nothing on sale right now. Get on the list and you&apos;ll hear it first.
            </p>
            <button
              type="button"
              onClick={() => openSignup("tours-empty")}
              className="px-8 py-4 bg-club-red hover:bg-club-red-dark text-white font-heading uppercase tracking-widest transition-colors"
            >
              Get Early Access
            </button>
          </div>
        )}

        {shows.length > 0 && (
          <div className="mt-12 pt-6 border-t border-club-blue/10 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
            <span className="text-club-gray-light/60 font-light">{sectionCopy.tours.noCityText}</span>
            <button
              type="button"
              onClick={() => openSignup("no-city")}
              className="self-start sm:self-auto font-heading uppercase tracking-widest text-sm text-club-red hover:text-white transition-colors"
            >
              {sectionCopy.tours.noCityCta} →
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
