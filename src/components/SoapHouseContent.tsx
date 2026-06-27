"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";
import Footer from "@/components/Footer";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Ornament, SoapBar, WhatsAppIcon } from "@/components/icons";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { site } from "@/lib/site";
import { useLang } from "@/lib/i18n/provider";

// Visual identity for each soap (colour panels stand in for product photos).
// The Vietnamese script and English name feed the small italic accent.
const SOAP_STYLE = [
  { swatch: "var(--color-jade)", text: "var(--color-gold-soft)", vi: "Sả", en: "Lemongrass" },
  { swatch: "var(--color-night)", text: "var(--color-gold-soft)", vi: "Than hoạt tính", en: "Charcoal Detox" },
  { swatch: "var(--color-gold)", text: "var(--color-night)", vi: "Mè dưỡng ẩm", en: "Sesame Nourish" },
];

function SoapHeader() {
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
          <span className="sm:hidden">{t.soap.navRestaurant}</span>
        </Link>
        <span className="hidden font-display text-base italic text-gold-soft sm:inline">
          Grandma&apos;s Soap House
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

export default function SoapHouseContent() {
  const { lang, t } = useLang();
  const stats = [
    { n: t.soap.statNaturalN, l: t.soap.statNaturalL },
    { n: t.soap.statHandmadeN, l: t.soap.statHandmadeL },
    { n: t.soap.statLocalN, l: t.soap.statLocalL },
  ];

  return (
    <>
      <SoapHeader />
      <main>
        {/* HERO — asymmetric: copy left, artisanal image right */}
        <section className="relative grid min-h-[88svh] items-stretch bg-jade-deep lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-center px-5 pb-16 pt-28 text-cream sm:px-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-16">
            <Reveal>
              <div className="flex items-center gap-3 text-gold-soft">
                <SoapBar className="h-6 w-6" />
                <span className="eyebrow">{t.soap.heroEyebrow}</span>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.04] sm:text-6xl md:text-7xl">
                Grandma&apos;s
                <br />
                <span className="italic text-gold-soft">Soap House</span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-cream/80">
                {t.soap.heroSub}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#visit-soap"
                  className="rounded-full bg-terracotta px-7 py-3.5 text-center text-sm font-semibold text-cream shadow-lg transition-[transform,background-color] duration-300 hover:bg-terracotta-deep active:scale-[0.98]"
                >
                  {t.soap.ctaLook}
                </a>
                <a
                  href="#shelf"
                  className="rounded-full border border-cream/30 px-7 py-3.5 text-center text-sm font-semibold text-cream transition-colors duration-300 hover:bg-cream/10"
                >
                  {t.soap.ctaMake}
                </a>
              </div>
            </Reveal>
          </div>

          <div className="relative min-h-[42svh] lg:min-h-0">
            <Image
              src="/images/gallery/window.jpg"
              alt="Hand-thrown pottery, plants and a red fan in a window at Grandma's"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
            {/* graceful fade into the jade hero on the seam */}
            <div className="absolute inset-0 bg-gradient-to-r from-jade-deep/80 via-transparent to-transparent lg:bg-gradient-to-r" />
            <div className="absolute inset-0 bg-gradient-to-t from-jade-deep/40 to-transparent" />
          </div>
        </section>

        {/* STORY — heritage, asymmetric */}
        <section className="bg-cream py-24 sm:py-32">
          <div className="mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <Reveal>
              <div>
                <div className="flex items-center gap-3 text-gold-deep">
                  <Ornament className="h-5 w-5" />
                  <span className="eyebrow">{t.soap.ideaEyebrow}</span>
                </div>
                <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                  {t.soap.ideaHeadingLead}
                  <span className="italic text-gold-deep">{t.soap.ideaHeadingAccent}</span>
                </h2>
              </div>
            </Reveal>
            <div className="lg:pt-4">
              <Reveal delay={0.05}>
                <p className="text-lg leading-relaxed text-ink-soft">
                  {t.soap.ideaPara1}
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                  {t.soap.ideaPara2}
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <dl className="mt-9 grid grid-cols-3 gap-6 border-t border-line pt-8">
                  {stats.map((s) => (
                    <div key={s.l}>
                      <dt className="font-display text-2xl font-semibold text-terracotta sm:text-3xl">
                        {s.n}
                      </dt>
                      <dd className="mt-1 text-xs uppercase tracking-wider text-ink-faint">
                        {s.l}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </section>

        {/* SOAP SHELF — scent identities, offset for rhythm */}
        <section id="shelf" className="bg-cream-deep py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <Reveal>
                <div className="flex items-center gap-3 text-gold-deep">
                  <SoapBar className="h-5 w-5" />
                  <span className="eyebrow">{t.soap.shelfEyebrow}</span>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-5 font-display text-4xl font-semibold text-ink sm:text-5xl">
                  {t.soap.shelfHeading}
                </h2>
              </Reveal>
            </div>

            <Stagger className="mt-14 grid gap-6 sm:grid-cols-3" amount={0.15}>
              {t.soap.soaps.map((s, i) => {
                const style = SOAP_STYLE[i];
                const accent = lang === "vi" ? style.en : style.vi;
                return (
                  <StaggerItem
                    key={style.en}
                    className={i === 1 ? "sm:mt-10" : i === 2 ? "sm:mt-5" : ""}
                  >
                    <article className="group overflow-hidden rounded-[1.5rem] bg-paper ring-1 ring-line transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-18px_rgba(36,25,16,0.28)]">
                      {/* tactile colour panel — stands in for product photography */}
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
                        <SoapBar className="h-20 w-20 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:-rotate-3" />
                        <span className="absolute bottom-4 left-5 font-display text-sm italic opacity-80">
                          {accent}
                        </span>
                      </div>
                      <div className="p-6">
                        <h3 className="font-display text-2xl font-semibold text-ink">
                          {s.name}
                        </h3>
                        <p className="mt-2 leading-relaxed text-ink-soft">{s.note}</p>
                      </div>
                    </article>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </section>

        {/* CRAFTS */}
        <section className="bg-cream py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
              <Reveal>
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <div className="flex items-center gap-3 text-gold-deep">
                    <Ornament className="h-5 w-5" />
                    <span className="eyebrow">{t.soap.craftsEyebrow}</span>
                  </div>
                  <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                    {t.soap.craftsHeading}
                  </h2>
                  <p className="mt-5 max-w-sm text-lg text-ink-soft">
                    {t.soap.craftsSub}
                  </p>
                </div>
              </Reveal>

              <Stagger className="grid grid-cols-2 gap-4 sm:grid-cols-3" amount={0.1}>
                {t.soap.crafts.map((c) => (
                  <StaggerItem key={c.name}>
                    <div className="group h-full rounded-2xl border border-line bg-paper p-5 transition-colors duration-300 hover:border-gold/40">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream-deep text-gold-deep ring-1 ring-line">
                        <Ornament className="h-5 w-5" />
                      </span>
                      <h3 className="mt-4 font-display text-lg font-medium text-ink">
                        {c.name}
                      </h3>
                      <p className="mt-0.5 text-sm text-ink-faint">{c.note}</p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </section>

        {/* VISIT / cross-link back to the restaurant */}
        <section
          id="visit-soap"
          className="relative overflow-hidden bg-jade-deep py-24 text-cream sm:py-32"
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
              <SoapBar className="h-9 w-9 text-gold-soft" />
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 font-display text-4xl font-semibold leading-tight sm:text-5xl">
                {t.soap.visitHeading}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mx-auto mt-5 max-w-xl text-lg text-cream/80">
                {t.soap.visitSubPre}
                {site.address.line1}, {site.address.line2}
                {t.soap.visitSubPost}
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
                  <WhatsAppIcon className="h-5 w-5" /> {t.soap.messageUs}
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <Link
                href="/"
                className="mt-8 inline-flex items-center gap-2 text-sm text-gold-soft underline-offset-4 hover:underline"
              >
                <ArrowLeft className="h-4 w-4" /> {t.soap.backToRestaurant}
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
