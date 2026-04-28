"use client";

import { motion } from "framer-motion";
import { WhatsAppIcon } from "./icons/WhatsApp";
import { WHATSAPP_LINK } from "@/lib/data";

export function FloatingCTA() {
  return (
    <motion.a
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", bounce: 0.4 }}
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noreferrer"
      aria-label="Pedir por WhatsApp"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/50 animate-ping"
      />
      <div className="relative grid place-items-center size-14 rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.7)] group-hover:scale-110 transition-transform">
        <WhatsAppIcon className="size-7" />
      </div>
    </motion.a>
  );
}
