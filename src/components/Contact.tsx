"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "./icons/WhatsApp";
import { WHATSAPP_LINK, WHATSAPP_DISPLAY } from "@/lib/data";

export function Contact() {
  return (
    <section
      id="contacto"
      className="relative bg-brand-orange text-brand-ink overflow-hidden"
    >
      <div className="relative mx-auto max-w-[1400px] px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-12 gap-10 md:gap-12 items-center">
          {/* Left: copy + CTA */}
          <div className="md:col-span-7 relative z-20">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 text-xs font-bold tracking-[0.3em] uppercase text-brand-ink/70"
            >
              <span className="block w-10 h-[2px] bg-brand-ink/70" />
              Pedí tu smash
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 font-display text-[clamp(3.5rem,9vw,9rem)] leading-[0.85] max-w-5xl"
            >
              Tu smash,
              <br />
              <span className="font-script text-brand-cream">en casa.</span>
            </motion.h2>

            <p className="mt-8 max-w-lg text-lg md:text-xl text-brand-ink/80">
              Escribinos por WhatsApp, te confirmamos el tiempo y te llega caliente.
            </p>

            <motion.a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-brand-ink text-brand-cream pl-3 pr-6 py-3 shadow-[0_12px_28px_-8px_rgba(26,14,7,0.5)] hover:bg-brand-charcoal transition-colors"
            >
              <span className="grid place-items-center size-11 rounded-full bg-[#25D366] text-white">
                <WhatsAppIcon className="size-5" />
              </span>
              <span className="font-display text-2xl md:text-3xl leading-none tracking-wider">
                {WHATSAPP_DISPLAY}
              </span>
              <ArrowUpRight className="size-5 text-brand-cream group-hover:rotate-45 transition-transform duration-300" />
            </motion.a>

            <div className="mt-10 flex flex-wrap gap-x-10 gap-y-3 text-sm text-brand-ink/70">
              <span className="inline-flex items-center gap-2">
                <span className="block size-1.5 rounded-full bg-brand-ink/60" />
                Delivery en San Fernando
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="block size-1.5 rounded-full bg-brand-ink/60" />
                Abierto · 20:00 a 00:00
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="block size-1.5 rounded-full bg-brand-ink/60" />
                Efectivo / Transferencia
              </span>
            </div>
          </div>

          {/* Right: big driving scooter feature */}
          <motion.div
            initial={{ opacity: 0, x: 60, scale: 0.9 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5 relative z-10 flex justify-center md:justify-end"
          >
            {/* Polaroid-style frame, scooter at native DPR size */}
            <motion.div
              animate={{ rotate: [-3, 2, -3] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="relative bg-brand-cream border-4 border-brand-ink/90 p-3 pb-10 rounded-sm shadow-[0_30px_40px_-10px_rgba(26,14,7,0.4)]">
                <div className="relative w-[200px] md:w-[240px] aspect-square bg-brand-orange/15 flex items-center justify-center overflow-hidden">
                  <motion.div
                    animate={{ y: [0, -6, 0, -4, 0] }}
                    transition={{
                      duration: 1.1,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative w-[86%]"
                  >
                    {/* speed lines (inside the polaroid frame) */}
                    <span className="pointer-events-none absolute top-1/2 -translate-y-1/2 -left-4 flex flex-col gap-1.5">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          aria-hidden
                          className="block h-[2px] rounded-full bg-brand-ink/50"
                          initial={{ x: 20, width: 4, opacity: 0 }}
                          animate={{
                            x: [-4, -24],
                            width: [20, 4],
                            opacity: [0, 0.8, 0],
                          }}
                          transition={{
                            duration: 0.9,
                            repeat: Infinity,
                            ease: "easeOut",
                            delay: i * 0.22,
                          }}
                        />
                      ))}
                    </span>
                    <Image
                      src="/brand/stickers/egg-scooter.png"
                      alt="Digers delivery"
                      width={435}
                      height={385}
                      quality={100}
                      sizes="240px"
                      priority={false}
                      className="w-full h-auto"
                    />
                  </motion.div>
                </div>
                <div className="mt-3 text-center font-script text-xl text-brand-ink/90">
                  delivery
                </div>
              </div>
              {/* Tape corner */}
              <span
                aria-hidden
                className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-brand-cream/70 border border-brand-ink/15 rotate-[-4deg] shadow-sm"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
