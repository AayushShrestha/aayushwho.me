"use client";

import { useRef, useState } from "react";
import { lnbf } from "@/data/content";
import JoinButton from "./JoinButton";
import { openSignup, signedUp } from "./SignupDialog";
import { btn, Field, Honeypot, Input, Textarea } from "./fields";

const { talk, promos, promosCopy } = lnbf;
const EMPTY = { message: "", guest: "", link: "", name: "", website: "" };
const heading = "font-lnbf text-5xl uppercase leading-[0.9] text-balance md:text-7xl";

/**
 * The promo videos and the "what should we talk about next?" form. They share
 * state: "Tell us your side" under a promo puts its question on the form, in
 * place of the options. Everything lands in Big Game's Inbox.
 */
export default function LnbfTalk() {
  const [about, setAbout] = useState<string | null>(null);
  const [kind, setKind] = useState(talk.options[0].id);
  const [v, setV] = useState(EMPTY);
  const [status, setStatus] = useState<"idle" | "pending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const option = talk.options.find((o) => o.id === kind) ?? talk.options[0];
  const guest = !about && kind === "guest";
  const story = !about && kind === "story";
  const set = (k: keyof typeof EMPTY) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });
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
        body: JSON.stringify({
          kind: "question",
          topic: "lnbf",
          lnbfKind: about ? "answer" : kind,
          about: about ?? (guest ? v.guest : undefined),
          link: guest ? v.link : undefined,
          message: v.message,
          name: story ? undefined : v.name,
          website: v.website,
        }),
      });
      const r = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(String(r.error ?? "Something went wrong. Try again."));
      setV(EMPTY);
      setAbout(null);
      setStatus("done");
      // Ask once more, while they're keen: hear when it's on the show.
      if (!signedUp()) window.setTimeout(() => openSignup("lnbf-sent"), 600);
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

      <section ref={section} id="talk" className="mx-auto w-full max-w-5xl scroll-mt-20 px-5 pb-20 md:px-12">
        <div className="rounded-[2.5rem] bg-white p-6 sm:p-10 md:p-14">
          <h2 className={heading}>{talk.heading}</h2>
          <p lang="ne-Latn" className="mt-3 text-xl font-bold text-lnbf-red">{talk.ne}</p>
          <p className="mt-4 text-lg leading-relaxed">{talk.body}</p>

          {status === "done" ? (
            <div role="status" className="mt-8 flex flex-col items-start gap-4 border-t border-line pt-8">
              <p className={heading}>{talk.doneHeading}</p>
              <p className="text-lg">{talk.doneBody}</p>
              <JoinButton placement="lnbf-sent" variant="dark">{lnbf.launchCta}</JoinButton>
              <button type="button" onClick={() => setStatus("idle")} className={btn.link}>
                {talk.again}
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="relative mt-8 space-y-5">
              <Honeypot value={v.website} onChange={(website) => setV({ ...v, website })} />
              {about ? (
                <div className="flex items-start justify-between gap-3 rounded-2xl bg-lnbf-blue/30 py-2 pl-4 pr-2">
                  <p className="py-2 font-semibold">{about}</p>
                  <button type="button" onClick={() => setAbout(null)} aria-label="Remove this question" className="flex h-11 w-11 shrink-0 items-center justify-center text-2xl leading-none">
                    ×
                  </button>
                </div>
              ) : (
                <fieldset>
                  <legend className="sr-only">What are you sending?</legend>
                  <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
                    {talk.options.map((o) => (
                      <label
                        key={o.id}
                        className="flex min-h-14 cursor-pointer items-center justify-center rounded-2xl border-2 border-ink px-3 py-2 text-center font-semibold leading-tight transition-colors hover:bg-lnbf-blue/30 has-checked:bg-lnbf-blue has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink"
                      >
                        <input type="radio" name="lnbfKind" value={o.id} checked={kind === o.id} onChange={() => setKind(o.id)} className="sr-only" />
                        {o.tab}
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}
              {guest && (
                <Field label={talk.guestName}>
                  <Input required maxLength={200} autoComplete="off" value={v.guest} onChange={set("guest")} />
                </Field>
              )}
              <Field label={about ? talk.answerLabel : option.label}>
                <Textarea required rows={about ? 4 : option.rows} maxLength={2000} value={v.message} onChange={set("message")} />
              </Field>
              {guest && (
                <Field label={talk.guestLink}>
                  <Input maxLength={300} autoComplete="off" placeholder="Instagram, YouTube, anything" value={v.link} onChange={set("link")} />
                </Field>
              )}
              {!story && (
                <Field label={talk.nameLabel}>
                  <Input maxLength={100} autoComplete="off" value={v.name} onChange={set("name")} />
                </Field>
              )}
              {!guest && <p className="text-sm text-ink-soft">{story ? talk.storyRule : talk.rule}</p>}
              {error && <p role="alert" className="text-sm text-accent">{error}</p>}
              <button type="submit" disabled={status === "pending"} className={`${btn.dark} w-full disabled:opacity-50 md:w-auto md:px-12`}>
                {status === "pending" ? "Sending…" : talk.submit}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
