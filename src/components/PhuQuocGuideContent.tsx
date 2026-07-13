"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Bike,
  Compass,
  HeartPulse,
  Landmark,
  Mail,
  Phone,
  UtensilsCrossed,
  Waves,
} from "lucide-react";
import Footer from "@/components/Footer";
import { CountUp, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { LanternString, Ornament } from "@/components/icons";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { site } from "@/lib/site";
import { guideCategories, guideFaqs } from "@/lib/guide";
import { useLang } from "@/lib/i18n/provider";

// One lucide glyph per chapter — keyed by category id.
const CATEGORY_ICON: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  essentials: Compass,
  transport: Bike,
  sea: Waves,
  taste: UtensilsCrossed,
  care: HeartPulse,
  culture: Landmark,
};

const PLACE_COUNT = guideCategories.reduce((n, c) => n + c.items.length, 0);

function GuideHeader() {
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
          Phú Quốc Guide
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

export default function PhuQuocGuideContent() {
  const { lang, t } = useLang();

  return (
    <>
      <GuideHeader />
      <main>
        {/* HERO — island night, chapter pills, animated stats */}
        <section className="relative overflow-hidden bg-night">
          <Image
            src="/images/hero/hero-lanterns.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-45"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-night/60 via-night/55 to-night" />

          <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-40">
            <Reveal>
              <LanternString className="h-12 w-56 text-gold-soft" />
            </Reveal>
            <Reveal delay={0.05}>
              <div className="mt-4 flex items-center gap-3 text-gold-soft">
                <Compass className="h-5 w-5" strokeWidth={1.6} />
                <span className="eyebrow">{t.guide.heroEyebrow}</span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-[1.06] text-cream sm:text-6xl md:text-7xl">
                {t.guide.heroTitleLead}
                <span className="italic text-gold-soft">{t.guide.heroTitleAccent}</span>
              </h1>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/80">
                {t.guide.heroSub}
              </p>
            </Reveal>

            {/* chapter pills */}
            <Stagger className="mt-10 flex flex-wrap gap-2.5" amount={0.1}>
              {guideCategories.map((c) => {
                const Icon = CATEGORY_ICON[c.id];
                return (
                  <StaggerItem key={c.id} y={12}>
                    <a
                      href={`#${c.id}`}
                      className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/5 px-4 py-2 text-sm font-medium text-cream/90 backdrop-blur-sm transition-all duration-300 hover:border-gold/50 hover:bg-cream/10 hover:text-cream"
                    >
                      <Icon className="h-4 w-4 text-gold-soft" strokeWidth={1.6} />
                      {c.title[lang]}
                    </a>
                  </StaggerItem>
                );
              })}
            </Stagger>

            {/* animated stats */}
            <Reveal delay={0.2}>
              <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-cream/15 pt-8">
                <div>
                  <dt className="font-display text-3xl font-semibold text-gold-soft">
                    <CountUp value={PLACE_COUNT} suffix="+" />
                  </dt>
                  <dd className="mt-1 text-xs uppercase tracking-wider text-cream/60">
                    {t.guide.statPlacesL}
                  </dd>
                </div>
                <div>
                  <dt className="font-display text-3xl font-semibold text-gold-soft">
                    <CountUp value={guideCategories.length} />
                  </dt>
                  <dd className="mt-1 text-xs uppercase tracking-wider text-cream/60">
                    {t.guide.statChaptersL}
                  </dd>
                </div>
                <div>
                  <dt className="font-display text-3xl font-semibold text-gold-soft">
                    <CountUp value={100} suffix="%" />
                  </dt>
                  <dd className="mt-1 text-xs uppercase tracking-wider text-cream/60">
                    {t.guide.statLocalL}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </section>

        {/* CHAPTERS */}
        {guideCategories.map((cat, ci) => {
          const Icon = CATEGORY_ICON[cat.id];
          return (
            <section
              key={cat.id}
              id={cat.id}
              className={`scroll-mt-24 py-20 sm:py-24 ${ci % 2 ? "bg-cream-deep" : "bg-cream"}`}
            >
              <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="max-w-xl">
                    <Reveal>
                      <div className="flex items-center gap-3 text-gold-deep">
                        <Icon className="h-5 w-5" strokeWidth={1.6} />
                        <span className="eyebrow">
                          {String(ci + 1).padStart(2, "0")}
                        </span>
                      </div>
                    </Reveal>
                    <Reveal delay={0.05}>
                      <h2 className="mt-4 font-display text-3xl font-semibold text-ink sm:text-4xl">
                        {cat.title[lang]}
                      </h2>
                    </Reveal>
                    <Reveal delay={0.1}>
                      <p className="mt-2 text-lg text-ink-soft">{cat.sub[lang]}</p>
                    </Reveal>
                  </div>
                </div>

                <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" amount={0.1}>
                  {cat.items.map((item) => {
                    const inner = (
                      <article
                        className={`group relative flex h-full flex-col rounded-[1.25rem] border border-line bg-paper p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          item.soon
                            ? "opacity-75"
                            : "hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_20px_40px_-20px_rgba(36,25,16,0.3)]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="rounded-full bg-cream-deep px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-gold-deep ring-1 ring-line">
                            {item.tag[lang]}
                          </span>
                          {item.soon && (
                            <span className="text-[0.65rem] font-medium uppercase tracking-[0.14em] text-ink-faint">
                              {t.guide.soon}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                          {item.name[lang]}
                        </h3>
                        <p className="mt-1.5 leading-relaxed text-ink-soft">
                          {item.note[lang]}
                        </p>
                        {item.contact && (
                          <p className="mt-3 text-sm text-ink-faint">{item.contact}</p>
                        )}
                        {!item.soon && (
                          <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-terracotta">
                            {t.guide.explore}
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </span>
                        )}
                      </article>
                    );
                    if (item.href && !item.soon) {
                      const external = item.href.startsWith("http");
                      return (
                        <StaggerItem key={item.name.en} className="h-full">
                          {external ? (
                            <a href={item.href} target="_blank" rel="noopener noreferrer" className="block h-full">
                              {inner}
                            </a>
                          ) : (
                            <Link href={item.href} className="block h-full">
                              {inner}
                            </Link>
                          )}
                        </StaggerItem>
                      );
                    }
                    return (
                      <StaggerItem key={item.name.en} className="h-full">
                        {inner}
                      </StaggerItem>
                    );
                  })}
                </Stagger>
              </div>

              {/* one discreet sponsor band, after the second chapter */}
              {ci === 1 && (
                <div className="mx-auto mt-16 max-w-7xl px-5 sm:px-8">
                  <Reveal>
                    <a
                      href={`mailto:${site.email}?subject=Ph%C3%BA%20Qu%E1%BB%91c%20Guide%20%E2%80%94%20Sponsor%20slot`}
                      className="group relative block overflow-hidden rounded-[1.5rem] bg-night px-8 py-12 text-center text-cream ring-1 ring-gold/30 transition-shadow duration-300 hover:shadow-[0_28px_56px_-24px_rgba(26,18,10,0.6)] sm:py-14"
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                        style={{
                          background:
                            "radial-gradient(60% 80% at 50% 0%, rgba(192,137,45,0.22), transparent 70%)",
                        }}
                      />
                      <span className="eyebrow relative text-gold-soft">
                        {t.guide.sponsorEyebrow}
                      </span>
                      <h3 className="relative mt-4 font-display text-3xl font-semibold sm:text-4xl">
                        {t.guide.sponsorHeading}
                      </h3>
                      <p className="relative mx-auto mt-3 max-w-md text-cream/75">
                        {t.guide.sponsorSub}
                      </p>
                      <span className="relative mt-7 inline-block rounded-full bg-terracotta px-7 py-3.5 text-sm font-semibold shadow-lg transition-[transform,background-color] duration-300 group-hover:bg-terracotta-deep">
                        {t.guide.sponsorCta}
                      </span>
                    </a>
                  </Reveal>
                </div>
              )}
            </section>
          );
        })}

        {/* FAQ — condensed traveller answers */}
        <section className="bg-cream py-20 sm:py-24">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <Reveal>
              <div className="flex items-center gap-3 text-gold-deep">
                <Ornament className="h-5 w-5" />
                <span className="eyebrow">{t.guide.faqEyebrow}</span>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-3xl font-semibold text-ink sm:text-4xl">
                {t.guide.faqHeading}
              </h2>
            </Reveal>
            <Stagger className="mt-10 divide-y divide-line" amount={0.1}>
              {guideFaqs.map((f) => (
                <StaggerItem key={f.q.en} y={16}>
                  <div className="py-6 first:pt-0">
                    <h3 className="flex gap-3 font-display text-xl font-medium text-ink">
                      <span aria-hidden="true" className="text-gold">
                        —
                      </span>
                      {f.q[lang]}
                    </h3>
                    <p className="mt-2 pl-7 leading-relaxed text-ink-soft">{f.a[lang]}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>

        {/* PARTNER CTA */}
        <section className="relative overflow-hidden bg-night py-20 text-cream sm:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(50% 60% at 20% 10%, rgba(192,137,45,0.16), transparent 70%)",
            }}
          />
          <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
            <Reveal className="flex justify-center">
              <LanternString className="h-10 w-48 text-gold-soft" />
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 font-display text-4xl font-semibold leading-tight sm:text-5xl">
                {t.guide.partnerHeading}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mx-auto mt-4 max-w-xl text-lg text-cream/80">
                {t.guide.partnerSub}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={`tel:${site.phones[1].tel}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-7 py-3.5 text-sm font-semibold text-cream shadow-lg transition-[transform,background-color] duration-300 hover:bg-terracotta-deep active:scale-[0.98]"
                >
                  <Phone className="h-4.5 w-4.5" strokeWidth={1.7} /> {t.guide.ctaCall}
                </a>
                <a
                  href={`mailto:${site.email}?subject=Ph%C3%BA%20Qu%E1%BB%91c%20Guide%20%E2%80%94%20Listing`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/30 px-7 py-3.5 text-sm font-semibold text-cream transition-colors duration-300 hover:bg-cream/10"
                >
                  <Mail className="h-4.5 w-4.5" strokeWidth={1.7} /> {t.guide.ctaEmail}
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
