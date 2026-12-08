"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { heroContent } from "@/data/content";
import ParallaxDepth from "@/components/ParallaxDepth";
import { openSignup } from "./SignupDialog";

export default function Hero({ onSale }: { onSale: { name: string; url: string } | null }) {
  return (
    <section className="relative w-full h-dvh flex flex-col justify-center overflow-hidden">
      {/* Background — depth-based parallax (WebGL); falls back to static image */}
      <link rel="preload" as="image" href="/images/hero-image.webp" />
      <ParallaxDepth
        imageSrc="/images/hero-image.webp"
        depthSrc="/images/hero-depth.png"
        strength={1.5}
        easing={0.05}
        zoom={1}
        depthBlur={0.1}
        depthContrast={1}
        verticalBias={-0.8}
        centerBias={0.6}
        scrollStrength={0.3}
        className="absolute inset-0 z-0 w-full h-full"
        fallback={
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/hero-image.png"
              alt="Aayush Shrestha Stand Up Comedy"
              fill
              className="object-cover object-top"
              priority
            />
          </div>
        }
      />

      {/* Hero Content — lower on mobile via mt-36, centered on desktop via justify-center */}
      <div className="relative z-10 px-6 md:px-16 max-w-7xl mx-auto w-full mt-[100px] md:mt-0">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {onSale && (
            <a
              href={onSale.url}
              className="group mb-4 inline-flex flex-wrap items-center gap-x-2 bg-club-red px-3 py-1.5 font-heading text-sm md:text-base uppercase tracking-widest text-white shadow-lg shadow-black/50 hover:bg-club-red-dark transition-colors"
            >
              {onSale.name}
              <span className="text-white/70">
                {heroContent.onSaleSuffix}
                <span aria-hidden className="ml-2 inline-block transition-transform group-hover:translate-x-1">→</span>
              </span>
            </a>
          )}
          <h1 className="font-heading text-7xl drop-shadow-2xl md:text-7xl lg:text-9xl leading-none text-white tracking-tight">
            AAYUSH<br/><span className="text-club-red mix-blend-screen drop-shadow-xl">SHRESTHA</span>
          </h1>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 md:mt-10 flex flex-wrap gap-4"
        >
          <button
            type="button"
            onClick={() => openSignup("hero")}
            className="px-6 py-4 md:px-8 bg-club-red text-white font-heading uppercase tracking-widest text-sm hover:bg-club-blue transition-colors shadow-lg shadow-black/50"
          >
            {heroContent.primaryCTA.label}
          </button>
          <a
            href={heroContent.secondaryCTA.href}
            className="px-6 py-4 md:px-8 border border-club-gray-light/60 text-club-gray-light font-heading uppercase tracking-widest text-sm hover:border-club-red hover:text-club-red transition-colors"
          >
            {heroContent.secondaryCTA.label}
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-60"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <span className="text-xs uppercase tracking-widest mb-2 font-heading text-club-blue">Scroll</span>
        <div className="w-px h-10 bg-club-blue"></div>
      </motion.div>
    </section>
  );
}
