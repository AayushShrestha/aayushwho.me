"use client";

import { useCallback, useEffect, useState } from "react";
import { listSizeLabel, type ShortSignup, type SignupSettings } from "@/lib/biggame";
import Modal from "./Modal";
import ShortSignupForm, { type Team } from "./ShortSignupForm";
import SignupForm from "./SignupForm";
import { lnbf, pressQuote, signupCopy, signupReward } from "@/data/content";

const EVENT = "aw:open-signup";
const DISMISSED = "aw_signup_dismissed_at";
const SIGNED_UP = "aw_signed_up";
const QUIET_DAYS = 14;

/** Open the early-access dialog from anywhere (buttons pass where they are). */
export function openSignup(placement: string, team?: Team) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: { placement, team } }));
}

/** Already on the list, on this browser. */
export function signedUp() {
  return store.get(SIGNED_UP) === "1";
}

const store = {
  get: (k: string) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k: string, v: string) => {
    try {
      localStorage.setItem(k, v);
    } catch {}
  },
};

/**
 * The early-access dialog. Opens from buttons, from ?join in the URL, and once
 * on its own: after 30 s, half-way down the page, or (desktop) when the pointer
 * leaves for the tab bar. Never for people already on the list, and at most
 * once every 14 days after a dismissal.
 */
export default function SignupDialog({
  settings,
  short = null,
  fallbackUrl,
  auto = true,
}: {
  settings: SignupSettings | null;
  /** The podcast's email-or-phone signup; podcast buttons ("lnbf…") use it when set. */
  short?: ShortSignup | null;
  fallbackUrl: string | null;
  /** Open on its own (timer, scroll, exit intent). Off on short pages that already ask. */
  auto?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState("popup");
  const [team, setTeam] = useState<Team | undefined>();
  const [joined, setJoined] = useState(false);

  const show = useCallback(
    (where: string, pick?: Team) => {
      if (!settings) {
        if (fallbackUrl) window.open(fallbackUrl, "_blank", "noopener");
        return;
      }
      setPlacement(where);
      setTeam(pick);
      setJoined(false);
      setOpen(true);
    },
    [settings, fallbackUrl],
  );

  useEffect(() => {
    const onOpen = (e: Event) => {
      const d = (e as CustomEvent<{ placement: string; team?: Team }>).detail;
      show(d?.placement ?? "button", d?.team);
    };
    window.addEventListener(EVENT, onOpen);
    // ?join (e.g. aayushwho.me/?join from a video) opens it straight away.
    const t = new URLSearchParams(window.location.search).has("join")
      ? window.setTimeout(() => show("join-link"), 0)
      : undefined;
    return () => {
      window.removeEventListener(EVENT, onOpen);
      window.clearTimeout(t);
    };
  }, [show]);

  useEffect(() => {
    if (!auto || !settings || store.get(SIGNED_UP)) return;
    const last = Number(store.get(DISMISSED) ?? 0);
    if (Date.now() - last < QUIET_DAYS * 86_400_000) return;
    let fired = false;
    // Don't interrupt someone watching a clip: wait until the player is off screen.
    let watching = false;
    const player = document.getElementById("showcase");
    const io = player
      ? new IntersectionObserver(([e]) => (watching = e.isIntersecting), { threshold: 0.4 })
      : null;
    if (player) io?.observe(player);
    const fire = () => {
      if (fired) return;
      if (watching) {
        window.clearTimeout(retry);
        retry = window.setTimeout(fire, 5_000);
        return;
      }
      fired = true;
      cleanup();
      show("popup");
    };
    const onScroll = () => {
      const h = document.documentElement;
      if (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) > 0.5) fire();
    };
    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && window.matchMedia("(pointer: fine)").matches) fire();
    };
    let retry: number | undefined;
    const timer = window.setTimeout(fire, 30_000);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseout", onLeave);
    function cleanup() {
      window.clearTimeout(timer);
      window.clearTimeout(retry);
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onLeave);
    }
    return cleanup;
  }, [auto, settings, show]);

  const close = () => {
    setOpen(false);
    if (!joined) store.set(DISMISSED, String(Date.now()));
  };

  const podcast = placement.startsWith("lnbf");
  if (podcast && short) {
    const side = lnbf.teams.sides.find((s) => s.id === team);
    const sent = placement === "lnbf-sent";
    const [heading, accent, body] = side
      ? [lnbf.teams.dialogHeading, `${side.name}.`, lnbf.teams.dialogBody]
      : sent
        ? [lnbf.signup.sentHeading, lnbf.signup.sentHeadingAccent, lnbf.signup.sentBody]
        : [lnbf.signup.heading, lnbf.signup.headingAccent, lnbf.signup.body];
    return (
      <Modal open={open} onClose={close} title={side ? `Join Team ${side.name}` : "Get on the list"}>
        {!joined && (
          <div className="mb-6 pr-6">
            <p className="font-display text-5xl leading-none">
              {heading} <em className="text-accent">{accent}</em>
            </p>
            <p className="mt-3 text-ink-soft">{body}</p>
          </div>
        )}
        <ShortSignupForm
          key={`${placement}-${team ?? ""}`}
          short={short}
          placement={placement}
          team={team}
          doneBody={side ? lnbf.teams.doneBody : lnbf.signup.doneBody}
          onDone={() => setJoined(true)}
        />
      </Modal>
    );
  }

  const copy = podcast ? lnbf.signup : signupCopy;

  return (
    <Modal open={open} onClose={close} title="Get on the list">
      {settings && (
        <>
          {!joined && (
            <div className="mb-6 pr-6">
              <p className="font-display text-5xl leading-none">
                {copy.heading} <em className="text-accent">{copy.headingAccent}</em>
              </p>
              {listSizeLabel(settings.listSize) && (
                <p className="mt-3 text-sm font-semibold text-accent">
                  {listSizeLabel(settings.listSize)} people already on it
                </p>
              )}
              <p className="mt-3 text-ink-soft">{copy.body}</p>
              {signupReward.videoId && (
                <p className="mt-3 text-sm font-semibold">
                  {signupReward.promise}
                </p>
              )}
              <p className="mt-4 text-sm text-ink-soft">
                <span className="italic">&ldquo;{pressQuote.text}&rdquo;</span>{" "}
                <span className="text-xs font-medium">— {pressQuote.source}</span>
              </p>
            </div>
          )}
          <SignupForm key={placement} settings={settings} placement={placement} doneBody={copy.doneBody} onDone={() => setJoined(true)} />
        </>
      )}
    </Modal>
  );
}
