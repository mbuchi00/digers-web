"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { WhatsAppIcon } from "./icons/WhatsApp";
import { ArrowUpRight, Star } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/data";

const marqueeItems = [
  "SMASH BURGERS",
  "SAN FERNANDO",
  "DESDE 2023",
  "ZONA NORTE",
  "CARNE FRESCA",
  "HECHO A MANO",
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative pt-32 md:pt-36 pb-0 overflow-hidden bg-brand-cream"
    >
      {/* Diagonal orange stripe on top */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 -right-20 w-[420px] h-[420px] rounded-full bg-brand-orange/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 -left-32 w-[360px] h-[360px] rounded-full bg-brand-orange/15 blur-3xl"
      />

      {/* Starburst decoration top-right */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        aria-hidden
        className="pointer-events-none absolute top-28 right-[6%] md:right-[10%] opacity-80 hidden md:block"
      >
        <svg width="90" height="90" viewBox="0 0 100 100" fill="none">
          <path
            d="M50 0 L55 42 L100 50 L55 58 L50 100 L45 58 L0 50 L45 42 Z"
            fill="#ef5d1b"
          />
        </svg>
      </motion.div>

      <div className="relative mx-auto max-w-[1400px] px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* LEFT: copy */}
          <div className="lg:col-span-7 relative z-10">
            {/* Eyebrow badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-3 rounded-full border-2 border-brand-ink px-4 py-1.5 text-[11px] font-bold tracking-[0.25em] uppercase text-brand-ink"
            >
              <span className="block size-1.5 rounded-full bg-brand-orange animate-pulse" />
              San Fernando · Desde 2023
              <span className="block size-1.5 rounded-full bg-brand-orange animate-pulse" />
            </motion.div>

            {/* Big display title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display leading-[0.82] tracking-[-0.01em]"
            >
              <span className="block text-[clamp(4rem,12vw,10rem)] text-brand-ink">
                LA MEJOR
              </span>
              <span className="block text-[clamp(4rem,12vw,10rem)] text-brand-orange text-shadow-retro">
                SMASH
              </span>
              <span className="block text-[clamp(3.5rem,10vw,8rem)] text-brand-ink -mt-1">
                DE&nbsp;ZONA&nbsp;NORTE.
              </span>
            </motion.h1>

            {/* Script tagline */}
            <motion.div
              initial={{ opacity: 0, rotate: -4, y: 10 }}
              animate={{ opacity: 1, rotate: -3, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-4 md:mt-6 inline-block"
            >
              <span className="font-script text-3xl md:text-5xl text-brand-orange">
                smasheadas al momento
              </span>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10 flex flex-wrap items-center gap-4 md:gap-6"
            >
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-brand-ink text-brand-cream px-6 py-4 font-bold tracking-[0.15em] uppercase text-sm hover:bg-brand-orange transition-colors"
              >
                <WhatsAppIcon className="size-5" />
                Pedí por WhatsApp
                <ArrowUpRight className="size-5 group-hover:rotate-45 transition-transform duration-300" />
              </a>
              <a
                href="#menu"
                className="group inline-flex items-center gap-2 font-bold tracking-[0.15em] uppercase text-sm text-brand-ink hover:text-brand-orange transition-colors"
              >
                Ver la carta
                <span className="block w-8 h-[2px] bg-brand-ink group-hover:bg-brand-orange group-hover:w-12 transition-all" />
              </a>
            </motion.div>

            {/* Rating + stats row */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.65 }}
              className="mt-10 flex flex-wrap items-center gap-6 md:gap-10 text-brand-ink"
            >
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5 text-brand-orange">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="size-4 fill-brand-orange" />
                  ))}
                </div>
                <span className="font-bold text-sm">4.9</span>
                <span className="text-sm text-brand-ink/60">· 200+ pedidos</span>
              </div>
              <div className="hidden sm:flex items-center gap-2 text-sm">
                <span className="block size-2 rounded-full bg-green-600 animate-pulse" />
                <span className="font-bold">Abierto ahora</span>
                <span className="text-brand-ink/60">· Delivery 20 min</span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: mascot in burst frame */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-[72%] md:w-[80%] lg:w-full max-w-[460px]"
            >
              {/* Orange burst behind */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                aria-hidden
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <svg viewBox="0 0 200 200" className="w-[118%] h-[118%]">
                  <g fill="#ef5d1b" opacity="0.15">
                    {Array.from({ length: 24 }).map((_, i) => {
                      const angle = (i * 360) / 24;
                      return (
                        <rect
                          key={i}
                          x="98"
                          y="0"
                          width="4"
                          height="20"
                          transform={`rotate(${angle} 100 100)`}
                        />
                      );
                    })}
                  </g>
                </svg>
              </motion.div>

              {/* Floating mascot */}
              <motion.div
                animate={{ y: [0, -14, 0], rotate: [-2, 2, -2] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                <Image
                  src="/brand/stickers/burger-walk.png"
                  alt="Digers mascot"
                  width={459}
                  height={578}
                  priority
                  quality={100}
                  sizes="(max-width: 1024px) 72vw, 460px"
                  className="w-full h-auto drop-shadow-[0_40px_30px_rgba(42,26,16,0.25)]"
                />
              </motion.div>

              {/* Price tag pill */}
              <motion.div
                initial={{ opacity: 0, rotate: -20, scale: 0.8 }}
                animate={{ opacity: 1, rotate: -12, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.8, type: "spring" }}
                className="absolute -bottom-2 -left-2 md:-left-6 bg-brand-orange text-brand-cream px-5 py-2 rounded-full border-4 border-brand-ink shadow-[4px_4px_0_0_rgba(42,26,16,1)] font-display text-2xl tracking-wider"
              >
                DESDE $6500
              </motion.div>

            </motion.div>
          </div>
        </div>
      </div>

      {/* Checker strip */}
      <div className="relative mt-16 md:mt-24 bg-checker h-6 border-y-2 border-brand-ink" />

      {/* Marquee */}
      <div className="relative border-b-2 border-brand-ink bg-brand-ink text-brand-cream overflow-hidden">
        <div className="flex w-max animate-marquee py-5">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map(
            (item, i) => (
              <div
                key={i}
                className="flex items-center gap-10 px-10 whitespace-nowrap"
              >
                <span className="font-display text-4xl tracking-wider">
                  {item}
                </span>
                <span className="text-brand-orange text-3xl">✦</span>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
