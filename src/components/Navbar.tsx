"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { openSignup } from "./SignupDialog";
import { btn } from "./fields";

const navLinks = [
  { name: "Shows", href: "/#tours" },
  { name: "Watch", href: "/#showcase" },
  { name: "Podcast", href: "/lnbf" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 z-50 w-full transition-colors duration-300 ${
          scrolled || open ? "bg-paper/95 backdrop-blur border-b border-line" : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 md:h-20 max-w-6xl items-center justify-between px-5 md:px-12">
          <Link href="/" onClick={() => setOpen(false)} className="font-display text-2xl md:text-3xl italic text-ink">
            aayushwho
          </Link>

          <div className="hidden items-center gap-8 text-[15px] font-medium md:flex">
            {navLinks.map((l) => (
              <Link key={l.name} href={l.href} className="hover:text-accent transition-colors">
                {l.name}
              </Link>
            ))}
            <button type="button" onClick={() => openSignup("nav")} className={btn.dark}>
              Get on the list
            </button>
          </div>

          <button
            type="button"
            className="relative z-50 -mr-2 flex h-11 w-11 items-center justify-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <svg aria-hidden="true" className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeWidth={2} d="M4 8h16M4 16h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="fixed inset-0 z-40 flex flex-col bg-paper px-6 pt-28 md:hidden">
          <div className="flex flex-col gap-6">
            {navLinks.map((l) => (
              <Link key={l.name} href={l.href} onClick={() => setOpen(false)} className="font-display text-5xl">
                {l.name}
              </Link>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              openSignup("nav");
            }}
            className={`${btn.primary} mt-10 self-start text-lg`}
          >
            Get on the list
          </button>
        </div>
      )}
    </>
  );
}
