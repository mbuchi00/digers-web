"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const steps = [
  {
    n: "01",
    title: "Carne fresca",
    body: "Cortes seleccionados cada día. Nunca congelada.",
    sticker: "/brand/stickers/burger-sit.png",
    size: { w: 521, h: 486 },
  },
  {
    n: "02",
    title: "Smash a la plancha",
    body: "Aplastamos sobre hierro caliente para lograr una costra caramelizada.",
    sticker: "/brand/stickers/egg-chef.png",
    size: { w: 611, h: 638 },
  },
  {
    n: "03",
    title: "Armado al momento",
    body: "Cheddar fundido, pan esponjoso y salsas recién hechas.",
    sticker: "/brand/stickers/burger-thumbs.png",
    size: { w: 616, h: 611 },
  },
];

export function Process() {
  return (
    <section className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-[clamp(3rem,7vw,6rem)] leading-[0.9] text-brand-ink max-w-4xl"
        >
          Del fuego <span className="font-script text-brand-orange">a tu mesa</span>
        </motion.h2>

        <div className="mt-16 md:mt-24 grid md:grid-cols-3 gap-12 md:gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className={`relative md:px-8 ${i > 0 ? "md:border-l border-brand-ink/10" : ""}`}
            >
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
                transition={{
                  duration: 5 + i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.3,
                }}
                className="relative w-28 md:w-32 mb-6"
              >
                <Image
                  src={s.sticker}
                  alt=""
                  width={s.size.w}
                  height={s.size.h}
                  className="w-full h-auto drop-shadow-[0_12px_16px_rgba(42,26,16,0.15)]"
                />
              </motion.div>

              <div className="flex items-baseline gap-3">
                <span className="font-display text-xl text-brand-orange/60">{s.n}</span>
                <h3 className="font-display text-3xl md:text-4xl text-brand-ink leading-tight">
                  {s.title}
                </h3>
              </div>
              <p className="mt-4 text-brand-ink/70 leading-relaxed max-w-xs">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
