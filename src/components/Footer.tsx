import Image from "next/image";
import { InstagramIcon } from "./icons/Instagram";
import { WHATSAPP_DISPLAY, WHATSAPP_LINK } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative bg-brand-cream text-brand-ink border-t border-brand-ink/10">
      <div className="relative mx-auto max-w-[1400px] px-6 py-14">
        <div className="grid md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-6 flex items-center gap-5">
            <Image
              src="/brand/logo-circle.png"
              alt="Digers Smash Burger"
              width={1206}
              height={1062}
              className="w-28 md:w-32 h-auto"
            />
            <div>
              <div className="font-script text-5xl md:text-6xl text-brand-orange leading-none">
                Digers
              </div>
              <div className="text-xs font-bold tracking-[0.25em] uppercase text-brand-ink/60 mt-2">
                Smash Burger · San Fernando
              </div>
            </div>
          </div>

          <div className="md:col-span-6 flex flex-col md:items-end gap-3">
            <a
              href={WHATSAPP_LINK}
              className="font-display text-2xl hover:text-brand-orange transition-colors"
            >
              {WHATSAPP_DISPLAY}
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold tracking-[0.15em] uppercase text-brand-ink/70 hover:text-brand-orange transition-colors"
            >
              <InstagramIcon className="size-4" />
              @digers.smashburger
            </a>
          </div>
        </div>

        <div
          aria-hidden
          className="mt-14 font-display text-[18vw] md:text-[14vw] leading-[0.8] text-brand-ink/[0.05] select-none pointer-events-none tracking-tight text-center"
        >
          DIGERS
        </div>

        <div className="mt-4 pt-6 border-t border-brand-ink/10 text-xs text-brand-ink/50 text-center">
          © {new Date().getFullYear()} Digers Smash Burger · Since 2023
        </div>
      </div>
    </footer>
  );
}
