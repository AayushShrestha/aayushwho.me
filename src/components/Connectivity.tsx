"use client";

import { useState } from "react";
import { socialLinks, communityContent, sectionCopy } from "@/data/content";
import { btn, Field, Honeypot, Input, Textarea, submitClass } from "./fields";
import Modal from "./Modal";
import { openSignup } from "./SignupDialog";
import SocialIcon from "./SocialIcon";



const copy = sectionCopy.community;
const connectCopy = sectionCopy.connectivity;

type Status = "idle" | "pending" | "done";

async function sendInquiry(body: Record<string, string>) {
  const res = await fetch("/api/inquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const r = await res.json().catch(() => ({}));
  return res.ok ? null : String(r.error ?? "Something went wrong. Try again.");
}

/** The Heckle Box: lands in Big Game's Inbox. A number is optional ("did I use it?"). */
function HeckleBox() {
  const [v, setV] = useState({ message: "", name: "", phone: "", website: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  if (status === "done")
    return (
      <div className="space-y-3" role="status">
        <p className="font-display text-3xl text-accent">{connectCopy.heckleThanks}</p>
        <button
          type="button"
          onClick={() => openSignup("heckle")}
          className={`${btn.link} text-left`}
        >
          {connectCopy.heckleFollowUp}
        </button>
      </div>
    );
  return (
    <form
      className="relative space-y-3"
      onSubmit={async (e) => {
        e.preventDefault();
        setStatus("pending");
        const err = await sendInquiry({ kind: "heckle", ...v });
        setError(err);
        setStatus(err ? "idle" : "done");
      }}
    >
      <Honeypot value={v.website} onChange={(x) => setV({ ...v, website: x })} />
      <Field label="Your heckle">
        <Textarea
          required
          maxLength={2000}
          value={v.message}
          onChange={(e) => setV({ ...v, message: e.target.value })}
          placeholder="A joke, a burn, or a genuine question."
        />
      </Field>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field label="Name (optional)">
          <Input value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} autoComplete="name" />
        </Field>
        <Field label="Number (optional)" hint="If you want to know if I used it.">
          <Input type="tel" value={v.phone} onChange={(e) => setV({ ...v, phone: e.target.value })} autoComplete="tel" />
        </Field>
      </div>
      {error && <p className="text-sm text-accent" role="alert">{error}</p>}
      <button type="submit" disabled={status === "pending" || !v.message.trim()} className={submitClass}>
        {status === "pending" ? "Sending…" : connectCopy.heckleSubmit}
      </button>
    </form>
  );
}

/** Booking requests (gigs, tours abroad, corporate) → Big Game's Inbox. */
function BookingForm() {
  const [v, setV] = useState({ name: "", email: "", phone: "", organisation: "", place: "", eventDate: "", message: "", website: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV({ ...v, [k]: e.target.value });
  if (status === "done")
    return (
      <div role="status" className="space-y-2">
        <p className="font-display text-4xl">
          Got <em className="text-accent">it.</em>
        </p>
        <p className="text-ink-soft">We&apos;ll get back to you within a couple of days.</p>
      </div>
    );
  return (
    <form
      className="relative space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!v.email && !v.phone) return setError("Add an email or a phone number so we can reply.");
        setStatus("pending");
        const err = await sendInquiry({ kind: "booking", ...v });
        setError(err);
        setStatus(err ? "idle" : "done");
      }}
    >
      <Honeypot value={v.website} onChange={(x) => setV({ ...v, website: x })} />
      <p className="font-display text-4xl pr-10">
        Book <em className="text-accent">Aayush</em>
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Your name">
          <Input required value={v.name} onChange={set("name")} autoComplete="name" />
        </Field>
        <Field label="Organisation (optional)">
          <Input value={v.organisation} onChange={set("organisation")} autoComplete="organization" />
        </Field>
        <Field label="Email">
          <Input type="email" value={v.email} onChange={set("email")} autoComplete="email" />
        </Field>
        <Field label="Phone / WhatsApp">
          <Input type="tel" value={v.phone} onChange={set("phone")} autoComplete="tel" />
        </Field>
        <Field label="Where">
          <Input value={v.place} onChange={set("place")} placeholder="City, country" />
        </Field>
        <Field label="When">
          <Input value={v.eventDate} onChange={set("eventDate")} placeholder="Date or month" />
        </Field>
      </div>
      <Field label="Tell us about it">
        <Textarea required maxLength={5000} value={v.message} onChange={set("message")} placeholder="Type of event, audience size, anything else." />
      </Field>
      {error && <p className="text-sm text-accent" role="alert">{error}</p>}
      <button type="submit" disabled={status === "pending"} className={submitClass}>
        {status === "pending" ? "Sending…" : "Send request"}
      </button>
    </form>
  );
}

export default function Connectivity() {
  const [booking, setBooking] = useState(false);
  const wa = communityContent.whatsapp.inviteUrl;

  return (
    <section id="contact" className="w-full scroll-mt-20 border-t border-line py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 px-5 md:grid-cols-2 md:gap-24 md:px-12">

        {/* Inner Circle + Heckle Box — Left Column */}
        <div className="space-y-10"
        >
          <div className="space-y-6">
            <h2 className="font-display text-5xl md:text-6xl">
              {copy.heading} <em className="text-accent">{copy.headingAccent}</em>
            </h2>

            <div className="space-y-3">
              {/* Early-access list — compact row */}
              <div className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-white/40 px-5 py-4">
                <div>
                  <span className="font-semibold">{copy.list.title}</span>
                  <p className="mt-1 text-sm text-ink-soft">{copy.list.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => openSignup("contact")}
                  className={`${btn.primary} shrink-0 px-4 text-sm`}
                >
                  {copy.list.cta}
                </button>
              </div>

              {wa && (
                <div className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-white/40 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-ink shrink-0">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                </svg>
                    <span className="font-semibold">{copy.whatsapp.title}</span>
                  </div>
                  <a href={wa} target="_blank" rel="noopener noreferrer"
                    className={`${btn.outline} shrink-0 text-sm`}>
                    {copy.whatsapp.cta}
                  </a>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-4xl">{connectCopy.heckleHeading}</h3>
            <p className="text-ink-soft">{connectCopy.heckleSubheading}</p>
            <HeckleBox />
          </div>
        </div>

        {/* Socials & Booking — Right Column */}
        <div className="flex flex-col justify-between gap-12"
        >
          <div>
            <h3 className="font-display text-4xl mb-6">{connectCopy.connectHeading}</h3>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.platform}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.platform}
                  aria-label={s.platform}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-ink hover:bg-ink hover:text-paper transition-colors"
                >
                  <SocialIcon icon={s.icon} />
                </a>
              ))}
            </div>
          </div>

          <div className="border-t border-line pt-8">
            <h3 className="font-display text-4xl mb-2">{connectCopy.bookingHeading}</h3>
            <p className="text-ink-soft mb-6">{connectCopy.bookingSubheading}</p>
            <button
              type="button"
              onClick={() => setBooking(true)}
              className={btn.outline}
            >
              {connectCopy.bookingCta}
            </button>
          </div>
        </div>

      </div>
      <Modal open={booking} onClose={() => setBooking(false)} title="Book Aayush">
        <BookingForm />
      </Modal>
    </section>
  );
}
