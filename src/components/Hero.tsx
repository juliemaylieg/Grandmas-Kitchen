"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { site } from "@/lib/site";
import { useT } from "@/lib/i18n/provider";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // Subtle parallax: image drifts slower than text as you scroll away.
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-dvh items-center justify-center overflow-hidden"
    >
      {/* Background image with ken-burns + parallax */}
      <motion.div style={{ y: imageY }} className="absolute inset-0 -z-10">
        <div className="kenburns absolute inset-0">
          <Image
            src="/images/hero/hero-lanterns.jpg"
            alt="Lanterns glowing over the garden terrace at Grandma's Kitchen at night"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        {/* Legibility scrims */}
        <div className="absolute inset-0 bg-gradient-to-b from-night/70 via-night/35 to-night/85" />
        <div className="absolute inset-0 bg-night/20" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="mx-auto max-w-3xl px-6 pt-24 text-center text-cream"
      >
        <motion.p
          className="eyebrow text-gold-soft"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
        >
          {t.common.since} {site.since} · Dương Đông, Phú Quốc
        </motion.p>

        <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] sm:text-7xl md:text-8xl">
          {["Grandma's", "Kitchen"].map((word, i) => (
            <motion.span
              key={word}
              className="block overflow-hidden"
              aria-hidden="true"
            >
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: EASE, delay: 0.35 + i * 0.12 }}
              >
                {word}
              </motion.span>
            </motion.span>
          ))}
          <span className="sr-only">Grandma&apos;s Kitchen</span>
        </h1>

        <motion.p
          className="mx-auto mt-6 max-w-xl font-display text-lg italic text-cream/90 sm:text-xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.9 }}
        >
          <a
            href="#reserve"
            className="w-full rounded-full bg-terracotta px-8 py-4 text-sm font-semibold tracking-wide text-cream shadow-lg shadow-terracotta-deep/30 transition-all duration-300 hover:bg-terracotta-deep hover:shadow-xl hover:shadow-terracotta-deep/40 active:scale-[0.97] sm:w-auto"
          >
            {t.common.reserve}
          </a>
          <a
            href="#menu"
            className="w-full rounded-full border border-cream/40 px-8 py-4 text-sm font-semibold tracking-wide text-cream backdrop-blur-sm transition-all duration-300 hover:border-cream hover:bg-cream/10 active:scale-[0.97] sm:w-auto"
          >
            {t.hero.exploreMenu}
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-7 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
      >
        <motion.div
          className="flex h-11 w-7 items-start justify-center rounded-full border border-cream/50 p-1.5"
          aria-hidden="true"
        >
          <motion.span
            className="h-2 w-1 rounded-full bg-cream/80"
            animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
