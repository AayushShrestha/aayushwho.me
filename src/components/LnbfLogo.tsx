"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: no-preference)";
const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};
const canAnimate = () => {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  return window.matchMedia(QUERY).matches && !connection?.saveData;
};

/**
 * The podcast logo, gently moving. The still (80 KB) is what loads with the page;
 * the loop (1.5 MB) starts after that and replaces it when it's ready. The still is
 * hidden then, because the loop is transparent. People who turned motion off, or
 * turned data saving on, keep the still. Both are made in ~/Work/lnbf-motion.
 */
export default function LnbfLogo({ sizes }: { sizes: string }) {
  const animate = useSyncExternalStore(subscribe, canAnimate, () => false);
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      <Image src="/images/lnbf-logo-still.webp" alt="" fill preload sizes={sizes} className={`object-contain ${animate && loaded ? "invisible" : ""}`} />
      {animate && (
        <Image src="/images/lnbf-logo-loop.webp" alt="" fill unoptimized loading="eager" onLoad={() => setLoaded(true)} className={`object-contain ${loaded ? "" : "invisible"}`} />
      )}
    </>
  );
}
