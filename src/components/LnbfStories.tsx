"use client";

import { useRef, useState } from "react";
import { lnbf } from "@/data/content";
import JoinButton from "./JoinButton";
import { btn, Field, Honeypot, Input, Textarea } from "./fields";

const { settle, promos, promosCopy } = lnbf;
const heading = "font-lnbf text-5xl uppercase leading-[0.9] text-balance md:text-7xl";

/**
 * The promo videos and the story form. They share state: "Tell us your side"
 * under a promo puts its question on the form. Stories land in Big Game's Inbox.
 */
export default function LnbfStories() {
  const [about, setAbout] = useState<string | null>(null);
  const [v, setV] = useState({ message: "", name: "", website: "" });
  const [status, setStatus] = useState<"idle" | "pending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const section = useRef<HTMLElement>(null);

  function answer(question: string) {
    setAbout(question);
    if (status === "done") setStatus("idle");
    section.current?.scrollIntoView();
    // After the form has rendered (it may have been showing the thank-you).
    window.setTimeout(() => section.current?.querySelector("textarea")?.focus({ preventScroll: true }), 0);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("pending");
    setError(null);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "question", topic: "lnbf", about, ...v }),
      });
      const r = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(String(r.error ?? "Something went wrong. Try again."));
      setV({ message: "", name: "", website: "" });
      setAbout(null);
      setStatus("done");
    } catch (err) {
      setError(err instanceof TypeError ? "No connection. Try again." : (err as Error).message);
      setStatus("idle");
    }
  }

  return (
    <>
      {promos.length > 0 && (
        <section className="mx-auto w-full max-w-5xl px-5 pb-20 md:px-12">
          <h2 className={heading}>{promosCopy.heading}</h2>
          <p lang="ne-Latn" className="mt-2 text-xl font-medium">{promosCopy.ne}</p>
          <ul className="mt-8 flex flex-wrap gap-8">
            {promos.map((p) => (
              <li key={p.youtubeId} className={`flex w-full flex-col items-start gap-4 ${p.vertical ? "sm:w-72" : "md:w-[30rem]"}`}>
                <div className={`w-full overflow-hidden rounded-3xl border-4 border-white bg-ink ${p.vertical ? "aspect-[9/16]" : "aspect-video"}`}>
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${p.youtubeId}?rel=0&modestbranding=1`}
                    title={p.question}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full"
                  />
                </div>
                <h3 className="text-xl font-bold leading-snug">{p.question}</h3>
                <button type="button" onClick={() => answer(p.question)} className={btn.dark}>
                  {promosCopy.cta}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section ref={section} id="settle" className="mx-auto w-full max-w-5xl scroll-mt-20 px-5 pb-20 md:px-12">
        <div className="grid grid-cols-1 gap-10 rounded-[2.5rem] bg-white p-6 sm:p-10 md:grid-cols-2 md:gap-14 md:p-14">
          <div>
            <h2 className={heading}>{settle.heading}</h2>
            <p lang="ne-Latn" className="mt-3 text-xl font-bold text-lnbf-red">{settle.ne}</p>
            <p className="mt-5 text-lg leading-relaxed">{settle.body}</p>
          </div>

          {status === "done" ? (
            <div role="status" className="flex flex-col items-start gap-4 self-center">
              <p className={heading}>{settle.doneHeading}</p>
              <p className="text-lg">{settle.doneBody}</p>
              <JoinButton placement="lnbf-story" variant="dark">{lnbf.launchCta}</JoinButton>
              <button type="button" onClick={() => setStatus("idle")} className={btn.link}>
                {settle.again}
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="relative space-y-4">
              <Honeypot value={v.website} onChange={(website) => setV({ ...v, website })} />
              {about && (
                <div className="flex items-start justify-between gap-3 rounded-2xl bg-lnbf-blue/30 py-2 pl-4 pr-2">
                  <p className="py-2 font-semibold">{about}</p>
                  <button type="button" onClick={() => setAbout(null)} aria-label="Remove this question" className="flex h-11 w-11 shrink-0 items-center justify-center text-2xl leading-none">
                    ×
                  </button>
                </div>
              )}
              <Field label={settle.label}>
                <Textarea required rows={6} maxLength={2000} value={v.message} onChange={(e) => setV({ ...v, message: e.target.value })} />
              </Field>
              <Field label={settle.nameLabel} hint={settle.nameHint}>
                <Input maxLength={100} autoComplete="off" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} />
              </Field>
              <p className="text-sm text-ink-soft">{settle.rule}</p>
              {error && <p role="alert" className="text-sm text-accent">{error}</p>}
              <button type="submit" disabled={status === "pending" || !v.message.trim()} className={`${btn.dark} w-full disabled:opacity-50`}>
                {status === "pending" ? "Sending…" : settle.submit}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
