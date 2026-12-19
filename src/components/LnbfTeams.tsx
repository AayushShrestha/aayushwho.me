"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { lnbf } from "@/data/content";
import { openSignup } from "./SignupDialog";
import { TEAM_EVENT, TEAM_KEY, type Team } from "./ShortSignupForm";
import SocialIcon from "./SocialIcon";

const { teams } = lnbf;
const [left, right] = teams.sides; // Yozana left, Aayush right, as in the logo

// Hand-drawn look: wobbly corners, and an SVG filter that roughens edges.
// The filter only ever touches backgrounds and borders, never text.
const wobbly = { borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px" };
const wobbly2 = { borderRadius: "15px 225px 15px 255px / 255px 15px 225px 15px" };
const rough = { filter: "url(#lnbf-rough)" };
const hatch = (a: string, b: string) => `repeating-linear-gradient(-45deg, ${a} 0 7px, ${b} 7px 10px)`;

/** A box whose border and fill are drawn roughly; the content stays crisp. */
function Sketch({
  children,
  className = "",
  fill,
  shape = wobbly,
}: {
  children: ReactNode;
  className?: string;
  fill: string;
  shape?: React.CSSProperties;
}) {
  return (
    <div className={`relative ${className}`}>
      <div aria-hidden="true" className="absolute inset-0 border-[3px] border-ink" style={{ ...shape, ...rough, background: fill }} />
      <div className="relative">{children}</div>
    </div>
  );
}

/**
 * Team Yozana vs Team Aayush, with each host's socials. `aayushShare` is the
 * real split (0–100) worked out on the server, 50 while too few people have
 * picked. No numbers on screen.
 */
export default function LnbfTeams({ aayushShare, joinable }: { aayushShare: number; joinable: boolean }) {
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

  // The left side is Yozana's share.
  const pct = Math.min(94, Math.max(6, 100 - share));
  const move = "duration-[1600ms] ease-out motion-reduce:transition-none";

  return (
    <section id="teams" className="mx-auto w-full max-w-5xl px-5 pb-24 md:px-12">
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <filter id="lnbf-rough">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="5" />
        </filter>
      </svg>

      <div className="flex flex-col items-center gap-3 text-center">
        <h2 className="font-lnbf text-5xl uppercase leading-[0.9] text-balance md:text-7xl">
          {joinable ? teams.heading : teams.followHeading}
        </h2>
        <p lang="ne-Latn" className="text-xl font-bold text-lnbf-red">{joinable ? teams.ne : teams.followNe}</p>
        {joinable && <p className="max-w-md text-lg">{teams.body}</p>}
      </div>

      {/* Tug of war: Yozana, the bar, Aayush. Decorative; the split is never given as a number. */}
      <div aria-hidden="true" className="mt-10 flex items-center gap-1 md:gap-3">
        {[left, right].map((side, i) => (
          <div key={side.id} className={`relative w-20 shrink-0 sm:w-28 md:w-40 ${i === 0 ? "order-1 -rotate-6" : "order-3 rotate-6"}`}>
            <Image src={side.head} alt="" width={side.headW} height={400} className="h-auto w-full drop-shadow-[3px_4px_0_rgba(17,17,17,0.9)]" />
          </div>
        ))}
        <div className={`relative order-2 h-12 flex-1 md:h-16 ${joinable ? "" : "invisible"}`}>
          <div className="absolute inset-0 overflow-hidden border-[3px] border-ink" style={{ ...wobbly, ...rough, background: hatch("#111", "#3a3a3a") }}>
            <div className={`h-full transition-[width] ${move}`} style={{ width: `${pct}%`, background: hatch("#e10a0a", "#b70707") }} />
          </div>
          <span className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-[left] ${move}`} style={{ left: `${pct}%` }}>
            <Sketch fill="#fff" className="-rotate-6 px-2.5 py-1 md:px-4 md:py-1.5">
              <span className="font-lnbf text-xl uppercase leading-none md:text-3xl">vs</span>
            </Sketch>
          </span>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
        {[left, right].map((side, i) => {
          const host = lnbf.social.hosts.find((h) => h.name === side.name);
          const on = mine === side.id;
          const red = side.id === "yozana";
          return (
            <Sketch key={side.id} fill="#fff" shape={i === 0 ? wobbly : wobbly2} className={i === 0 ? "sm:-rotate-1" : "sm:rotate-1"}>
              <div className="flex flex-col items-center gap-5 px-5 py-8 text-center">
                <h3 className={`font-lnbf text-4xl uppercase leading-none md:text-5xl ${red ? "text-lnbf-red" : ""}`}>Team {side.name}</h3>
                {!joinable ? null : on ? (
                  <p role="status" className="font-lnbf text-2xl uppercase">
                    {teams.joined} {side.name} ✓
                  </p>
                ) : (
                  <button type="button" onClick={() => openSignup(`lnbf-team-${side.id}`, side.id)} className="group">
                    <Sketch fill={red ? "#e10a0a" : "#111"} shape={i === 0 ? wobbly2 : wobbly} className="transition-transform group-hover:-rotate-2 group-active:scale-95">
                      <span className="flex min-h-14 items-center px-7 py-3 text-lg font-bold text-white">
                        {mine ? `${teams.switchCta} to Team ${side.name}` : side.cta}
                      </span>
                    </Sketch>
                  </button>
                )}
                {host && host.links.length > 0 && (
                  <div className="flex flex-col items-center gap-3 border-t-2 border-dashed border-ink/40 pt-5">
                    <p className="font-semibold">Follow {side.name}</p>
                    <ul className="flex flex-wrap justify-center gap-2.5">
                      {host.links.map((l, k) => (
                        <li key={l.platform}>
                          <a
                            href={l.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${side.name} on ${l.platform}`}
                            title={l.platform}
                            className={`block transition-transform hover:-rotate-12 ${k % 2 ? "rotate-3" : "-rotate-3"}`}
                          >
                            <Sketch fill={red ? "#76bbff" : "#fff"} shape={k % 2 ? wobbly : wobbly2}>
                              <span className="flex h-12 w-12 items-center justify-center text-ink">
                                <SocialIcon icon={l.icon} />
                              </span>
                            </Sketch>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </Sketch>
          );
        })}
      </div>
    </section>
  );
}
