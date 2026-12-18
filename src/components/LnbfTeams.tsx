"use client";

import { useEffect, useState } from "react";
import { lnbf } from "@/data/content";
import { openSignup } from "./SignupDialog";
import { TEAM_EVENT, TEAM_KEY, type Team } from "./ShortSignupForm";

const { teams } = lnbf;
const [left, right] = teams.sides;

/**
 * Team Aayush vs Team Yozana. `aayushShare` is the real split (0–100) worked out
 * on the server, already 50 while too few people have picked. No numbers on screen.
 */
export default function LnbfTeams({ aayushShare }: { aayushShare: number }) {
  // Starts at the middle and moves to the real split, so the bar visibly settles.
  const [share, setShare] = useState(50);
  const [mine, setMine] = useState<Team | null>(null);

  useEffect(() => {
    const t = window.setTimeout(() => {
      setShare(aayushShare);
      try {
        const saved = localStorage.getItem(TEAM_KEY);
        if (saved === "aayush" || saved === "yozana") setMine(saved);
      } catch {}
    }, 150);
    const onJoin = (e: Event) => setMine((e as CustomEvent<{ team: Team }>).detail.team);
    window.addEventListener(TEAM_EVENT, onJoin);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener(TEAM_EVENT, onJoin);
    };
  }, [aayushShare]);

  const pct = Math.min(96, Math.max(4, share));
  const button =
    "inline-flex min-h-14 w-full items-center justify-center rounded-full px-6 py-3 text-lg font-bold transition-colors";

  return (
    <section className="mx-auto w-full max-w-5xl px-5 pb-20 md:px-12">
      <div className="flex flex-col items-center gap-4 text-center">
        <h2 className="font-lnbf text-5xl uppercase leading-[0.9] text-balance md:text-7xl">{teams.heading}</h2>
        <p lang="ne-Latn" className="text-xl font-bold text-lnbf-red">{teams.ne}</p>
        <p className="text-lg">{teams.body}</p>
      </div>

      <div className="mt-8 flex items-end justify-between font-lnbf text-3xl uppercase md:text-4xl">
        <span>Team {left.name}</span>
        <span>Team {right.name}</span>
      </div>
      {/* Decorative: the split is not given as a number anywhere, on purpose. */}
      <div
        aria-hidden="true"
        className="relative mt-3 flex h-10 w-full overflow-hidden rounded-full border-4 border-ink bg-lnbf-red md:h-12"
      >
        <div
          className="h-full bg-ink transition-[width] duration-[1600ms] ease-out motion-reduce:transition-none"
          style={{ width: `${pct}%` }}
        />
        <div
          className="absolute inset-y-0 w-1.5 -translate-x-1/2 bg-white transition-[left] duration-[1600ms] ease-out motion-reduce:transition-none"
          style={{ left: `${pct}%` }}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {teams.sides.map((side, i) => {
          const on = mine === side.id;
          return (
            <div key={side.id} className="flex flex-col items-center gap-2">
              {on ? (
                <p className={`${button} border-4 border-ink bg-white`} role="status">
                  {teams.joined} {side.name}
                </p>
              ) : (
                <button
                  type="button"
                  onClick={() => openSignup(`lnbf-team-${side.id}`, side.id)}
                  className={`${button} ${i === 0 ? "bg-ink text-white hover:bg-ink/85" : "bg-lnbf-red text-white hover:bg-ink"}`}
                >
                  {mine ? `${teams.switchCta} to Team ${side.name}` : side.cta}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
