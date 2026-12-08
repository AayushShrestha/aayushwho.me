"use client";

import { useState } from "react";
import type { SignupSettings } from "@/lib/biggame";
import { Field, Honeypot, Input, Select, submitClass } from "./fields";
import { signupCopy, signupReward } from "@/data/content";

const OTHER = "other";

/**
 * The early-access list form. Same fields and consent wording as Big Game's own
 * signup page (decision: phone is the identity, email is the channel).
 */
export default function SignupForm({
  settings,
  placement,
  onDone,
}: {
  settings: SignupSettings;
  placement: string;
  onDone?: () => void;
}) {
  const [v, setV] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    otherCountry: "",
    otherCity: "",
    consent: false,
    website: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "pending" | "done">("idle");
  const [referralUrl, setReferralUrl] = useState<string | null>(null);
  const set = (k: keyof typeof v) => (value: string | boolean) => setV((cur) => ({ ...cur, [k]: value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("pending");
    setErrors({});
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, consentVersion: settings.consentVersion, placement }),
      });
      const body = await res.json();
      if (!res.ok) {
        setErrors({ ...(body.fields ?? {}), form: body.error });
        setStatus("idle");
        return;
      }
      setReferralUrl(body.referralUrl ?? null);
      setStatus("done");
      try {
        localStorage.setItem("aw_signed_up", "1");
      } catch {}
      onDone?.();
    } catch {
      setErrors({ form: "No connection. Try again." });
      setStatus("idle");
    }
  }

  if (status === "done")
    return (
      <div className="space-y-4" role="status">
        <p className="font-heading text-3xl uppercase text-club-gray-light">
          {signupCopy.doneHeading} <span className="text-club-red">{signupCopy.doneHeadingAccent}</span>
        </p>
        <p className="text-club-gray-light/70 font-light">{signupCopy.doneBody}</p>
        {signupReward.videoId && (
          <div className="space-y-2 border-t border-club-blue/20 pt-4">
            <p className="font-heading uppercase tracking-widest text-sm text-club-red">{signupReward.doneHeading}</p>
            <div className="aspect-video w-full bg-club-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${signupReward.videoId}?rel=0&modestbranding=1`}
                title="A bit that never went online"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          </div>
        )}
        {referralUrl && (
          <div className="space-y-2 border-t border-club-blue/20 pt-4">
            <p className="text-sm text-club-gray-light/70">Bring your friends. Share your link:</p>
            <div className="flex gap-2">
              <input readOnly value={referralUrl} aria-label="Your share link" className="flex-1 min-w-0 bg-club-black border border-club-blue/20 px-3 py-2 text-xs" />
              <button
                type="button"
                onClick={() => navigator.clipboard?.writeText(referralUrl)}
                className="px-4 py-2 border border-club-red text-club-red font-heading uppercase tracking-widest text-xs hover:bg-club-red hover:text-white transition-colors"
              >
                Copy
              </button>
            </div>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`Get tickets to Aayush Shrestha's shows before everyone else: ${referralUrl}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-green-600 hover:bg-green-500 text-white font-heading uppercase tracking-widest text-xs transition-colors"
            >
              Share on WhatsApp
            </a>
          </div>
        )}
      </div>
    );

  const abroad = v.city === OTHER;
  const pending = status === "pending";
  return (
    <form onSubmit={submit} className="relative space-y-4" noValidate>
      <Honeypot value={v.website} onChange={set("website")} />
      <Field label="Name" error={errors.name}>
        <Input autoComplete="name" value={v.name} onChange={(e) => set("name")(e.target.value)} disabled={pending} aria-invalid={!!errors.name} />
      </Field>
      <Field label="Mobile number" error={errors.phone} hint="Outside Nepal? Start with + and your country code.">
        <Input type="tel" inputMode="tel" autoComplete="tel" placeholder="98XXXXXXXX" value={v.phone} onChange={(e) => set("phone")(e.target.value)} disabled={pending} aria-invalid={!!errors.phone} />
      </Field>
      <Field label="Email" error={errors.email}>
        <Input type="email" autoComplete="email" placeholder="you@email.com" value={v.email} onChange={(e) => set("email")(e.target.value)} disabled={pending} aria-invalid={!!errors.email} />
      </Field>
      <Field label="Your city" error={errors.city}>
        <Select value={v.city} onChange={(e) => set("city")(e.target.value)} disabled={pending} aria-invalid={!!errors.city}>
          <option value="">Pick your city</option>
          {settings.cities.map((c) => (
            <option key={c.code} value={c.code}>
              {c.name}
            </option>
          ))}
        </Select>
      </Field>
      {abroad && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Country" error={errors.otherCountry}>
            <Select value={v.otherCountry} onChange={(e) => set("otherCountry")(e.target.value)} disabled={pending} aria-invalid={!!errors.otherCountry}>
              <option value="">Pick a country</option>
              {settings.countries.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="City" error={errors.otherCity}>
            <Input value={v.otherCity} onChange={(e) => set("otherCity")(e.target.value)} disabled={pending} aria-invalid={!!errors.otherCity} />
          </Field>
        </div>
      )}
      <label className="flex items-start gap-3 text-sm text-club-gray-light/80">
        <input type="checkbox" checked={v.consent} onChange={(e) => set("consent")(e.target.checked)} disabled={pending} className="mt-1 accent-club-red" />
        <span>{settings.consentText}</span>
      </label>
      {errors.consent && <p className="text-xs text-red-400" role="alert">{errors.consent}</p>}
      {errors.form && <p className="text-sm text-red-400" role="alert">{errors.form}</p>}
      <button type="submit" disabled={pending} className={submitClass}>
        {pending ? "Sending…" : signupCopy.submit}
      </button>
    </form>
  );
}
