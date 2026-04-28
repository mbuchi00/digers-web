"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { burgers, drinks, extras, formatPrice, WHATSAPP_LINK } from "@/lib/data";

type Size = "simple" | "doble" | "triple";
const sizes: { id: Size; label: string }[] = [
  { id: "simple", label: "Simple" },
  { id: "doble", label: "Doble" },
  { id: "triple", label: "Triple" },
];

export function Menu() {
  const [size, setSize] = useState<Size>("doble");

  return (
    <section
      id="menu"
      className="relative py-28 md:py-40 bg-brand-orange text-brand-cream overflow-hidden"
    >
      <div className="relative mx-auto max-w-[1400px] px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-[clamp(3.5rem,9vw,8rem)] leading-[0.85]"
          >
            La <span className="font-script">carta</span>
          </motion.h2>

          <div className="flex items-center gap-4">
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-brand-cream/70">
              Tamaño
            </span>
            <div className="inline-flex items-center gap-1 border-2 border-brand-cream rounded-full p-1">
              {sizes.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSize(s.id)}
                  className={`relative px-5 py-2 text-sm font-bold rounded-full transition-colors ${
                    size === s.id ? "text-brand-orange" : "text-brand-cream"
                  }`}
                >
                  {size === s.id && (
                    <motion.div
                      layoutId="sizePill"
                      className="absolute inset-0 bg-brand-cream rounded-full"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                  <span className="relative">{s.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Carta */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Mascot */}
          <div className="lg:col-span-4 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative max-w-[340px] mx-auto lg:sticky lg:top-28"
            >
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image
                  src="/brand/stickers/burger-thumbs.png"
                  alt=""
                  width={616}
                  height={611}
                  className="w-full h-auto drop-shadow-[0_24px_30px_rgba(26,14,7,0.3)]"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* List */}
          <div className="lg:col-span-8 order-1 lg:order-2">
            <p className="text-brand-cream/85 mb-8">
              Todas las hamburguesas incluyen papas fritas.
            </p>

            <ul className="divide-y-2 divide-brand-cream/20">
              {burgers.map((b, i) => (
                <motion.li
                  key={b.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="group relative py-6 first:pt-0"
                >
                  <div className="flex items-baseline gap-4 md:gap-6">
                    <span className="font-display text-2xl text-brand-cream/50 w-10 shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-script text-5xl md:text-6xl text-brand-cream leading-none group-hover:text-brand-ink transition-colors">
                        {b.name}
                      </h3>
                      <p className="mt-2 text-brand-cream/80 text-sm md:text-base max-w-xl">
                        {b.ingredients.join(" · ")}
                      </p>
                    </div>

                    <motion.div
                      key={`${b.id}-${size}`}
                      initial={{ opacity: 0.3, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="font-display text-3xl md:text-5xl leading-none shrink-0"
                    >
                      ${formatPrice(b.prices[size])}
                    </motion.div>
                  </div>

                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Pedir ${b.name}`}
                    className="absolute inset-0"
                  />
                </motion.li>
              ))}
            </ul>

            {/* Drinks + Extras */}
            <div className="mt-14 grid sm:grid-cols-2 gap-10 pt-10 border-t-2 border-brand-cream/30">
              <div>
                <h3 className="font-script text-3xl mb-5">Bebidas</h3>
                <ul className="space-y-2.5">
                  {drinks.map((d) => (
                    <li
                      key={d.name}
                      className="flex items-baseline gap-3 text-base"
                    >
                      <span>{d.name}</span>
                      <span className="flex-1 border-b border-dashed border-brand-cream/40 translate-y-[-4px]" />
                      <span className="font-display text-xl">${formatPrice(d.price)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-script text-3xl mb-5">Extras</h3>
                <ul className="space-y-2.5">
                  {extras.map((d) => (
                    <li
                      key={d.name}
                      className="flex items-baseline gap-3 text-base"
                    >
                      <span>{d.name}</span>
                      <span className="flex-1 border-b border-dashed border-brand-cream/40 translate-y-[-4px]" />
                      <span className="font-display text-xl">${formatPrice(d.price)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
