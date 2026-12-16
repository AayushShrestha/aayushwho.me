"use client";

import { useEffect, useState } from "react";
import type { Show } from "@/lib/biggame";
import { nearestShow, type Geo } from "@/lib/nearest";
import { showDate, withContent } from "@/lib/url";
import { openSignup } from "./SignupDialog";
import { btn } from "./fields";

/**
 * The show nearest the visitor, as one ticket-shaped link. Starts with the next
 * show, then switches to one in the visitor's city once /api/geo answers.
 */
export default function NextShow({
  shows,
  placement,
  noCity,
  noCityCta,
}: {
  shows: Show[];
  placement: string;
  noCity: string;
  noCityCta: string;
}) {
  const [geo, setGeo] = useState<Geo | null>(null);
  useEffect(() => {
    let live = true;
    fetch("/api/geo")
      .then((r) => (r.ok ? r.json() : null))
      .then((g: Geo | null) => live && g && setGeo(g))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  const { show, local } = nearestShow(shows, geo);
  const abroad = !show && geo?.country && geo.country !== "NP";

  return (
    <div className="flex flex-col gap-3">
      {show?.url ? (
        <a
          href={withContent(show.url, placement)}
          className="group flex w-full max-w-md items-center justify-between gap-4 rounded-2xl border border-ink bg-paper/80 px-5 py-4 hover:bg-white/60 transition-colors"
        >
          <span className="flex flex-col">
            <span className="text-xs font-medium text-ink-soft">{local ? "Next show near you" : "Next show"}</span>
            <span className="font-display text-[26px] leading-tight">
              {show.city ?? show.venue}, {showDate(show.startsAt)}
            </span>
          </span>
          <span className={`${btn.primary} shrink-0 px-5 text-sm`}>Tickets</span>
        </a>
      ) : abroad ? (
        <p className="max-w-md text-lg">
          No dates in {geo?.city ?? "your city"} yet.{" "}
          <button type="button" onClick={() => openSignup(`${placement}-abroad`)} className={btn.link}>
            Tell me where to come.
          </button>
        </p>
      ) : null}
      {!abroad && (
        <p className="text-sm text-ink-soft">
          {show ? noCity : "New dates coming soon."}{" "}
          <button type="button" onClick={() => openSignup(`${placement}-no-city`)} className={btn.link}>
            {noCityCta}
          </button>
        </p>
      )}
    </div>
  );
}
