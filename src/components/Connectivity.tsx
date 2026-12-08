"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { socialLinks, communityContent, sectionCopy } from "@/data/content";
import { Field, Honeypot, Input, Textarea, submitClass } from "./fields";
import Modal from "./Modal";
import { openSignup } from "./SignupDialog";

const socialIconPaths: Record<string, string> = {
  instagram: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
  youtube: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  tiktok: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 2.37-1.13 4.67-2.9 6.22-1.74 1.54-4.14 2.22-6.42 1.84-2.31-.37-4.41-1.7-5.59-3.66-1.16-1.92-1.42-4.28-.79-6.41.64-2.11 2.2-3.87 4.19-4.75 1.54-.68 3.32-.83 4.96-.54V13.8c-.89-.25-1.84-.21-2.69.11-.84.3-1.57.88-2.03 1.65-.45.75-.6 1.66-.41 2.51.19.85.74 1.58 1.48 2.01.76.44 1.69.54 2.54.27.84-.25 1.55-.83 1.94-1.62.19-.39.29-.83.3-1.28V.02z",
  x: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  facebook: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
};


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
        <p className="font-heading text-club-red uppercase tracking-widest text-sm">{connectCopy.heckleThanks}</p>
        <button
          type="button"
          onClick={() => openSignup("heckle")}
          className="text-left text-club-gray-light/80 hover:text-white underline underline-offset-4 decoration-club-red transition-colors"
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
      {error && <p className="text-sm text-red-400" role="alert">{error}</p>}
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
        <p className="font-heading text-3xl uppercase text-club-gray-light">
          Got <span className="text-club-red">it.</span>
        </p>
        <p className="text-club-gray-light/70 font-light">We&apos;ll get back to you within a couple of days.</p>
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
      <p className="font-heading text-3xl uppercase text-club-gray-light pr-6">
        Book <span className="text-club-red">Aayush</span>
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
      {error && <p className="text-sm text-red-400" role="alert">{error}</p>}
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
    <section id="contact" className="relative w-full py-24 bg-club-black border-t border-club-blue/20">
      <div className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">

        {/* Inner Circle + Heckle Box — Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-10"
        >
          <div className="space-y-6">
            <h2 className="font-heading text-3xl md:text-4xl text-club-gray-light">
              {copy.heading} <span className="text-club-red">{copy.headingAccent}</span>
            </h2>

            <div className="space-y-3">
              {/* Early-access list — compact row */}
              <div className="flex items-center justify-between gap-4 border border-club-blue/20 bg-club-gray px-4 py-3 hover:border-club-red/40 transition-colors">
                <div>
                  <span className="font-heading text-sm text-club-gray-light uppercase tracking-wide">{copy.list.title}</span>
                  <p className="text-xs text-club-gray-light/50 font-light mt-1">{copy.list.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => openSignup("contact")}
                  className="text-xs font-heading uppercase tracking-widest text-club-red hover:text-white transition-colors shrink-0"
                >
                  {copy.list.cta} →
                </button>
              </div>

              {wa && (
                <div className="flex items-center justify-between gap-4 border border-club-blue/20 bg-club-gray px-4 py-3 hover:border-green-500/40 transition-colors">
                  <div className="flex items-center gap-3">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-green-500 shrink-0">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                </svg>
                    <span className="font-heading text-sm text-club-gray-light uppercase tracking-wide">{copy.whatsapp.title}</span>
                  </div>
                  <a href={wa} target="_blank" rel="noopener noreferrer"
                    className="text-xs font-heading uppercase tracking-widest text-green-500 hover:text-white transition-colors shrink-0">
                    {copy.whatsapp.cta} →
                  </a>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-heading text-2xl text-club-gray-light uppercase tracking-widest">{connectCopy.heckleHeading}</h3>
            <p className="text-club-gray-light/60 font-light">{connectCopy.heckleSubheading}</p>
            <HeckleBox />
          </div>
        </motion.div>

        {/* Socials & Booking — Right Column */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col justify-between gap-12"
        >
          <div>
            <h3 className="font-heading text-3xl text-club-gray-light mb-6 uppercase tracking-widest">{connectCopy.connectHeading}</h3>
            <div className="flex flex-wrap gap-4 text-club-gray-light/80">
              {socialLinks.map((s) => (
                <a
                  key={s.platform}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.platform}
                  className="hover:text-club-red transition-colors flex items-center justify-center w-12 h-12 bg-club-gray border border-club-blue/10 hover:border-club-red shadow-lg"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d={socialIconPaths[s.icon]} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="border-t border-club-blue/20 pt-8">
            <h3 className="font-heading text-2xl text-club-gray-light mb-2 uppercase tracking-widest">{connectCopy.bookingHeading}</h3>
            <p className="text-club-gray-light/60 font-light mb-6">{connectCopy.bookingSubheading}</p>
            <button
              type="button"
              onClick={() => setBooking(true)}
              className="inline-block px-8 py-4 border border-club-red text-club-red font-heading uppercase tracking-widest text-sm hover:bg-club-red hover:text-white transition-colors"
            >
              {connectCopy.bookingCta}
            </button>
          </div>
        </motion.div>

      </div>
      <Modal open={booking} onClose={() => setBooking(false)} title="Book Aayush">
        <BookingForm />
      </Modal>
    </section>
  );
}
