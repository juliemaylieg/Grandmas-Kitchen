"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "./motion";
import { Ornament } from "./icons";
import { site } from "@/lib/site";

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 text-gold-deep">
      <Ornament className="h-5 w-5" />
      <span className="eyebrow">{children}</span>
    </div>
  );
}

export default function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section id="story" className="relative bg-cream py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Images */}
        <div ref={ref} className="relative">
          <div className="grid grid-cols-5 gap-4">
            <motion.figure
              style={{ y: y1 }}
              className="col-span-3 overflow-hidden rounded-[1.5rem] shadow-xl shadow-ink/15 ring-1 ring-line"
            >
              <Image
                src="/images/story/dining-room.jpg"
                alt="Warm yellow dining room with thatched roof, lanterns and family photographs"
                width={900}
                height={600}
                sizes="(max-width: 1024px) 60vw, 30vw"
                className="h-full w-full object-cover"
              />
            </motion.figure>
            <motion.figure
              style={{ y: y2 }}
              className="col-span-2 mt-12 overflow-hidden rounded-[1.5rem] shadow-xl shadow-ink/15 ring-1 ring-line"
            >
              <Image
                src="/images/story/chef-portrait.jpg"
                alt="The lantern-lit terrace and bar at Grandma's Kitchen, framed by garden plants"
                width={500}
                height={650}
                sizes="(max-width: 1024px) 40vw, 22vw"
                className="h-full w-full object-cover"
              />
            </motion.figure>
          </div>
          {/* floating "since" badge */}
          <Reveal
            delay={0.2}
            className="absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-terracotta px-6 py-4 text-center text-cream shadow-lg shadow-terracotta-deep/35 sm:left-auto sm:right-6 sm:translate-x-0"
          >
            <span className="block font-display text-2xl font-semibold leading-none">
              Est. {site.since}
            </span>
            <span className="mt-1 block text-[0.6rem] uppercase tracking-[0.2em] text-gold-soft">
              Made with love
            </span>
          </Reveal>
        </div>

        {/* Copy */}
        <div>
          <Reveal>
            <SectionEyebrow>Our Story</SectionEyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
              Recipes passed down,
              <span className="italic text-gold-deep"> finished with French flair.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              Bếp Bà Ngoại — “Grandma’s Kitchen” — began in {site.since} with a simple
              idea: cook the way grandmother did. Everything is homemade, from the
              rice-paper rolls folded each morning to the slow clay-pot braises that
              perfume the dining room.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              Half the menu honours Vietnamese tradition with island-fresh herbs and
              Phú Quốc fish sauce; the other half brings a French hand to duck confit,
              lamb and fresh-made pasta. Two kitchens, one table — pull up a stool
              beneath the lanterns and stay a while.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-9 grid grid-cols-3 gap-6 border-t border-line pt-8">
              {[
                { n: "100%", l: "Homemade" },
                { n: "2", l: "Cuisines" },
                { n: `${new Date().getFullYear() - site.since}+`, l: "Years on the island" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-display text-3xl font-semibold text-terracotta sm:text-4xl">
                    {s.n}
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-ink-faint">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
