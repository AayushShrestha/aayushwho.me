"use client";

import { useCallback, useEffect, useState } from "react";
import type { SignupSettings } from "@/lib/biggame";
import Modal from "./Modal";
import SignupForm from "./SignupForm";

const EVENT = "aw:open-signup";
const DISMISSED = "aw_signup_dismissed_at";
const SIGNED_UP = "aw_signed_up";
const QUIET_DAYS = 14;

/** Open the early-access dialog from anywhere (buttons pass where they are). */
export function openSignup(placement: string) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: { placement } }));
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
export default function SignupDialog({ settings, fallbackUrl }: { settings: SignupSettings | null; fallbackUrl: string | null }) {
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState("popup");
  const [joined, setJoined] = useState(false);

  const show = useCallback(
    (where: string) => {
      if (!settings) {
        if (fallbackUrl) window.open(fallbackUrl, "_blank", "noopener");
        return;
      }
      setPlacement(where);
      setOpen(true);
    },
    [settings, fallbackUrl],
  );

  useEffect(() => {
    const onOpen = (e: Event) => show((e as CustomEvent<{ placement: string }>).detail?.placement ?? "button");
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
    if (!settings || store.get(SIGNED_UP)) return;
    const last = Number(store.get(DISMISSED) ?? 0);
    if (Date.now() - last < QUIET_DAYS * 86_400_000) return;
    let fired = false;
    const fire = () => {
      if (fired) return;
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
    const timer = window.setTimeout(fire, 30_000);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseout", onLeave);
    function cleanup() {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onLeave);
    }
    return cleanup;
  }, [settings, show]);

  const close = () => {
    setOpen(false);
    if (!joined) store.set(DISMISSED, String(Date.now()));
  };

  return (
    <Modal open={open} onClose={close} title="Get early access">
      {settings && (
        <>
          {!joined && (
            <div className="mb-6 pr-6">
              <p className="font-heading text-3xl md:text-4xl uppercase leading-none text-club-gray-light">
                Tickets <span className="text-club-red">before</span> everyone else.
              </p>
              <p className="mt-3 text-club-gray-light/70 font-light">
                Get on the list: early access to every show, and a heads-up when I&apos;m coming to your city. Nepal or anywhere else.
              </p>
            </div>
          )}
          <SignupForm key={placement} settings={settings} placement={placement} onDone={() => setJoined(true)} />
        </>
      )}
    </Modal>
  );
}
