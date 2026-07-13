"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, MapPin } from "lucide-react";
import Footer from "@/components/Footer";
import { CountUp, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { CoffeePhin, LanternString, Ornament, WhatsAppIcon } from "@/components/icons";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { site } from "@/lib/site";
import { useLang } from "@/lib/i18n/provider";

// Visual identity for each signature coffee (colour panels stand in for
// photography). The Vietnamese script and English name feed the italic accent.
const DRINK_STYLE = [
  { swatch: "var(--color-night)", text: "var(--color-gold-soft)", vi: "Cà phê trứng", en: "Egg Coffee" },
  { swatch: "var(--color-gold)", text: "var(--color-night)", vi: "Cà phê dừa", en: "Coconut Coffee" },
  { swatch: "var(--color-jade)", text: "var(--color-gold-soft)", vi: "Cà phê sữa đá", en: "Iced Milk Coffee" },
];

function CornerHeader() {
  const { t } = useLang();
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 text-sm font-medium text-cream/85 transition-colors hover:text-cream"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
          <span className="hidden sm:inline">Grandma&apos;s Kitchen</span>
          <span className="sm:hidden">{t.corner.navRestaurant}</span>
        </Link>
        <span className="hidden font-display text-base italic text-gold-soft sm:inline">
          Grandma&apos;s Corner
        </span>
        <div className="flex items-center gap-4">
          <LanguageSwitcher tone="dark" />
          <Link
            href="/#reserve"
            className="rounded-full bg-cream/10 px-4 py-2 text-sm font-semibold text-cream ring-1 ring-cream/25 backdrop-blur-sm transition-colors hover:bg-cream/20"
          >
            {t.common.reserve}
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default function GrandmasCornerContent() {
  const { lang, t } = useLang();

  // gentle parallax for the interlude image band
  const bandRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ["start end", "end start"],
  });
  const bandY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <>
      <CornerHeader />
      <main>
        {/* HERO — full-bleed café video under the lanterns */}
        <section className="relative flex min-h-[92svh] items-end overflow-hidden bg-night">
          {/* background video (poster keeps the night facade while it loads) */}
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/videos/grandmas-corner.mp4"
            poster="/images/gallery/facade-night.jpg"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
          {/* legibility overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-night/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-night/55 via-transparent to-transparent" />

          <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-32 text-cream sm:px-8 sm:pb-24">
            <Reveal>
              <LanternString className="h-12 w-56 text-gold-soft" />
            </Reveal>
            <Reveal delay={0.05}>
              <div className="mt-4 flex items-center gap-3 text-gold-soft">
                <CoffeePhin className="h-6 w-6" />
                <span className="eyebrow">{t.corner.heroEyebrow}</span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.04] sm:text-6xl md:text-7xl">
                Grandma&apos;s
                <br />
                <span className="italic text-gold-soft">Corner</span>
              </h1>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-4 font-display text-lg italic text-gold-soft/90">
                {t.corner.heroTagline}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-cream/85">
                {t.corner.heroSub}
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#sweets"
                  className="rounded-full bg-terracotta px-7 py-3.5 text-center text-sm font-semibold text-cream shadow-lg transition-[transform,background-color] duration-300 hover:bg-terracotta-deep active:scale-[0.98]"
                >
                  {t.corner.ctaSweets}
                </a>
                <a
                  href="#visit-corner"
                  className="rounded-full border border-cream/30 px-7 py-3.5 text-center text-sm font-semibold text-cream backdrop-blur-sm transition-colors duration-300 hover:bg-cream/10"
                >
                  {t.corner.ctaVisit}
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* THE CORNER — cosy intro, photo + copy + animated stats */}
        <section className="bg-cream py-24 sm:py-32">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <figure className="relative overflow-hidden rounded-[1.5rem] shadow-xl shadow-ink/15 ring-1 ring-line">
                <Image
                  src="/images/gallery/dining-yellow.jpg"
                  alt="The sunny yellow dining room under a thatched roof, hung with silk lanterns"
                  width={900}
                  height={1100}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="h-full w-full object-cover"
                />
              </figure>
            </Reveal>
            <div>
              <Reveal>
                <div className="flex items-center gap-3 text-gold-deep">
                  <Ornament className="h-5 w-5" />
                  <span className="eyebrow">{t.corner.ideaEyebrow}</span>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                  {t.corner.ideaHeadingLead}
                  <span className="italic text-gold-deep">{t.corner.ideaHeadingAccent}</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                  {t.corner.ideaPara1}
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                  {t.corner.ideaPara2}
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <dl className="mt-9 grid grid-cols-3 gap-6 border-t border-line pt-8">
                  <div>
                    <dt className="font-display text-2xl font-semibold text-terracotta sm:text-3xl">
                      <CountUp value={100} suffix="%" />
                    </dt>
                    <dd className="mt-1 text-xs uppercase tracking-wider text-ink-faint">
                      {t.corner.statHomemadeL}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-display text-2xl font-semibold text-terracotta sm:text-3xl">
                      {t.corner.statBrewN}
                    </dt>
                    <dd className="mt-1 text-xs uppercase tracking-wider text-ink-faint">
                      {t.corner.statBrewL}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-display text-2xl font-semibold text-terracotta sm:text-3xl">
                      {t.corner.statOpenN}
                    </dt>
                    <dd className="mt-1 text-xs uppercase tracking-wider text-ink-faint">
                      {t.corner.statOpenL}
                    </dd>
                  </div>
                </dl>
              </Reveal>
            </div>
          </div>
        </section>

        {/* SIGNATURE COFFEES — three colour panels, offset for rhythm */}
        <section className="bg-cream-deep py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <Reveal>
                <div className="flex items-center gap-3 text-gold-deep">
                  <CoffeePhin className="h-5 w-5" />
                  <span className="eyebrow">{t.corner.drinksEyebrow}</span>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-5 font-display text-4xl font-semibold text-ink sm:text-5xl">
                  {t.corner.drinksHeading}
                </h2>
              </Reveal>
            </div>

            <Stagger className="mt-14 grid gap-6 sm:grid-cols-3" amount={0.15}>
              {t.corner.drinks.map((d, i) => {
                const style = DRINK_STYLE[i];
                const accent = lang === "vi" ? style.en : style.vi;
                return (
                  <StaggerItem
                    key={style.en}
                    className={i === 1 ? "sm:mt-10" : i === 2 ? "sm:mt-5" : ""}
                  >
                    <article className="group overflow-hidden rounded-[1.5rem] bg-paper ring-1 ring-line transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-18px_rgba(36,25,16,0.28)]">
                      {/* tactile colour panel — stands in for drink photography */}
                      <div
                        className="relative flex aspect-[4/5] items-center justify-center overflow-hidden"
                        style={{ backgroundColor: style.swatch, color: style.text }}
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-40"
                          style={{
                            background:
                              "radial-gradient(70% 60% at 50% 30%, rgba(255,255,255,0.18), transparent 70%)",
                          }}
                        />
                        <CoffeePhin className="h-20 w-20 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:-rotate-3" />
                        <span className="absolute bottom-4 left-5 font-display text-sm italic opacity-80">
                          {accent}
                        </span>
                      </div>
                      <div className="p-6">
                        <h3 className="font-display text-2xl font-semibold text-ink">
                          {d.name}
                        </h3>
                        <p className="mt-2 leading-relaxed text-ink-soft">{d.note}</p>
                      </div>
                    </article>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </section>

        {/* INTERLUDE — parallax lantern band with the tagline */}
        <section ref={bandRef} className="relative h-[52svh] overflow-hidden sm:h-[62svh]">
          <motion.div style={{ y: bandY }} className="absolute inset-0 scale-110">
            <Image
              src="/images/gallery/dining-corner.jpg"
              alt="A cosy dining corner with family photographs, a red fan and a glowing lantern"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-night/45" />
          <div className="relative mx-auto flex h-full max-w-4xl items-center justify-center px-5 text-center sm:px-8">
            <Reveal>
              <p className="font-display text-3xl font-semibold italic leading-snug text-cream sm:text-5xl">
                “{t.corner.heroTagline}”
              </p>
            </Reveal>
          </div>
        </section>

        {/* SWEET THINGS — sticky heading + dessert grid */}
        <section id="sweets" className="bg-cream py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
              <Reveal>
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <div className="flex items-center gap-3 text-gold-deep">
                    <Ornament className="h-5 w-5" />
                    <span className="eyebrow">{t.corner.sweetsEyebrow}</span>
                  </div>
                  <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                    {t.corner.sweetsHeading}
                  </h2>
                  <p className="mt-5 max-w-sm text-lg text-ink-soft">
                    {t.corner.sweetsSub}
                  </p>
                </div>
              </Reveal>

              <Stagger className="grid grid-cols-2 gap-4 sm:grid-cols-3" amount={0.1}>
                {t.corner.sweets.map((s) => (
                  <StaggerItem key={s.name}>
                    <div className="group h-full rounded-2xl border border-line bg-paper p-5 transition-colors duration-300 hover:border-gold/40">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream-deep text-gold-deep ring-1 ring-line">
                        <Ornament className="h-5 w-5" />
                      </span>
                      <h3 className="mt-4 font-display text-lg font-medium text-ink">
                        {s.name}
                      </h3>
                      <p className="mt-0.5 text-sm text-ink-faint">{s.note}</p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </section>

        {/* VISIT / cross-link back to the restaurant */}
        <section
          id="visit-corner"
          className="relative overflow-hidden bg-night py-24 text-cream sm:py-32"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(50% 60% at 80% 20%, rgba(192,137,45,0.16), transparent 70%)",
            }}
          />
          <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
            <Reveal className="flex justify-center">
              <LanternString className="h-10 w-48 text-gold-soft" />
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 font-display text-4xl font-semibold leading-tight sm:text-5xl">
                {t.corner.visitHeading}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mx-auto mt-5 max-w-xl text-lg text-cream/80">
                {t.corner.visitSubPre}
                {site.address.line1}, {site.address.line2}
                {t.corner.visitSubPost}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={site.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-7 py-3.5 text-sm font-semibold text-cream shadow-lg transition-[transform,background-color] duration-300 hover:bg-terracotta-deep active:scale-[0.98]"
                >
                  <MapPin className="h-5 w-5" strokeWidth={1.7} /> {t.common.openMaps}
                </a>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-semibold text-night transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
                >
                  <WhatsAppIcon className="h-5 w-5" /> {t.corner.messageUs}
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <Link
                href="/"
                className="mt-8 inline-flex items-center gap-2 text-sm text-gold-soft underline-offset-4 hover:underline"
              >
                <ArrowLeft className="h-4 w-4" /> {t.corner.backToRestaurant}
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
