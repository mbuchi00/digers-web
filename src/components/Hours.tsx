"use client";

import { motion } from "framer-motion";
import { schedule, deliveryZones } from "@/lib/data";

export function Hours() {
  return (
    <section id="horarios" className="relative py-28 md:py-40">
      <div className="relative mx-auto max-w-[1400px] px-6">
        {/* HORARIOS */}
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-[clamp(3rem,7vw,6rem)] leading-[0.9] text-brand-ink"
            >
              Horarios
            </motion.h2>
            <p className="mt-5 text-brand-ink/70 max-w-sm">
              Abrimos de miércoles a domingo, o hasta agotar stock.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y-2 divide-brand-ink/10">
              {schedule.map((s, i) => (
                <motion.div
                  key={s.days}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="py-7 first:pt-0 flex items-baseline gap-6 flex-wrap"
                >
                  <span className="font-display text-4xl md:text-6xl text-brand-orange leading-none">
                    {s.hours}
                  </span>
                  <span className="font-script text-2xl md:text-3xl text-brand-ink leading-none">
                    {s.days}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-20 md:my-28 h-px bg-brand-ink/15" />

        {/* ENVIOS */}
        <div id="envios" className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-[clamp(3rem,7vw,6rem)] leading-[0.9] text-brand-ink"
            >
              Envíos a <span className="font-script text-brand-orange">Zona Norte</span>
            </motion.h2>
            <p className="mt-5 text-brand-ink/70 max-w-md">
              El costo varía según distancia. Retiro sin cargo en San Fernando,
              coordinado con el cliente.
            </p>
          </div>

          <div className="lg:col-span-7">
            <ul className="divide-y-2 divide-brand-ink/10">
              {deliveryZones.map((z, i) => (
                <motion.li
                  key={z}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="py-4 flex items-baseline gap-6 group"
                >
                  <span className="font-display text-xl text-brand-orange/60 w-10 shrink-0">
                    0{i + 1}
                  </span>
                  <span className="font-display text-2xl md:text-4xl text-brand-ink leading-none group-hover:text-brand-orange transition-colors">
                    {z}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
