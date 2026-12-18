"use client";

import { useState } from "react";
import type { ShortSignup } from "@/lib/biggame";
import { lnbf } from "@/data/content";
import { Field, Honeypot, Input, submitClass } from "./fields";

export type Team = (typeof lnbf.teams.sides)[number]["id"];

export const SIGNED_UP = "aw_signed_up";
export const TEAM_KEY = "lnbf_team";
export const TEAM_EVENT = "aw:lnbf-team";

/**
 * The podcast signup (Big Game 0065): one field for an email or a mobile
 * number, no city. With a team, it also puts the person on that team.
 */
export default function ShortSignupForm({
  short,
  placement,
  team,
  doneBody,
  onDone,
}: {
  short: ShortSignup;
  placement: string;
  team?: Team;
  doneBody: string;
  onDone?: () => void;
}) {
  const copy = lnbf.signup;
  const [v, setV] = useState({ name: "", contact: "", consent: false, website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "pending" | "done">("idle");
  const set = (k: keyof typeof v) => (value: string | boolean) => setV((cur) => ({ ...cur, [k]: value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!v.contact.trim()) {
      setErrors({ contact: "Give us an email or a mobile number" });
      return;
    }
    setStatus("pending");
    setErrors({});
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, short: true, team, placement, consentVersion: short.consentVersion }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrors({ ...(body.fields ?? {}), form: body.error ?? "Something went wrong. Try again." });
        setStatus("idle");
        return;
      }
      setStatus("done");
      try {
        localStorage.setItem(SIGNED_UP, "1");
        if (team) localStorage.setItem(TEAM_KEY, team);
      } catch {}
      if (team) window.dispatchEvent(new CustomEvent(TEAM_EVENT, { detail: { team } }));
      onDone?.();
    } catch {
      setErrors({ form: "No connection. Try again." });
      setStatus("idle");
    }
  }

  if (status === "done")
    return (
      <div className="space-y-3" role="status">
        <p className="font-display text-5xl">
          You&rsquo;re <em className="text-accent">in.</em>
        </p>
        <p className="text-ink-soft">{doneBody}</p>
      </div>
    );

  const pending = status === "pending";
  return (
    <form onSubmit={submit} className="relative space-y-4" noValidate>
      <Honeypot value={v.website} onChange={set("website")} />
      <Field label={copy.contactLabel} error={errors.contact} hint={copy.contactHint}>
        <Input
          type="text"
          inputMode="email"
          autoComplete="email"
          placeholder="you@email.com or 98XXXXXXXX"
          value={v.contact}
          onChange={(e) => set("contact")(e.target.value)}
          disabled={pending}
          aria-invalid={!!errors.contact}
        />
      </Field>
      <Field label={copy.nameLabel} error={errors.name}>
        <Input autoComplete="name" value={v.name} onChange={(e) => set("name")(e.target.value)} disabled={pending} aria-invalid={!!errors.name} />
      </Field>
      <label className="flex items-start gap-3 text-sm text-ink-soft">
        <input type="checkbox" checked={v.consent} onChange={(e) => set("consent")(e.target.checked)} disabled={pending} className="mt-1 h-4 w-4 accent-accent" />
        <span>{short.consentText}</span>
      </label>
      {errors.consent && <p className="text-xs text-accent" role="alert">{errors.consent}</p>}
      {errors.form && <p className="text-sm text-accent" role="alert">{errors.form}</p>}
      <button type="submit" disabled={pending} className={submitClass}>
        {pending ? "Sending…" : team ? lnbf.teams.sides.find((s) => s.id === team)?.cta : copy.submit}
      </button>
    </form>
  );
}
