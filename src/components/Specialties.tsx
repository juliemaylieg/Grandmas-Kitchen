"use client";

import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { Ornament } from "./icons";
import { signatures, formatPrice, accent } from "@/lib/menu";
import { useLang } from "@/lib/i18n/provider";

export default function Specialties() {
  const { lang, t } = useLang();
  return (
    <section className="relative overflow-hidden bg-cream-deep py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal className="flex justify-center">
            <div className="flex items-center gap-3 text-gold-deep">
              <Ornament className="h-5 w-5" />
              <span className="eyebrow">{t.specialties.eyebrow}</span>
              <Ornament className="h-5 w-5" />
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-4xl font-semibold text-ink sm:text-5xl">
              {t.specialties.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-lg text-ink-soft">
              {t.specialties.sub}
            </p>
          </Reveal>
        </div>

        <Stagger className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {signatures.map((dish) => (
            <StaggerItem key={dish.name.en}>
              <article className="group relative overflow-hidden rounded-2xl bg-ink shadow-md shadow-ink/20 ring-1 ring-line transition-shadow duration-500 hover:shadow-2xl hover:shadow-ink/30">
                <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[4/3]">
                  <Image
                    src={dish.image!}
                    alt={dish.name[lang]}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/20 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="font-display text-base italic text-gold-soft">
                    {accent(dish.name, lang)}
                  </p>
                  <div className="mt-1 flex items-end justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold leading-tight text-cream sm:text-xl">
                      {dish.name[lang]}
                    </h3>
                    <span className="shrink-0 rounded-full bg-cream/15 px-2.5 py-1 text-xs font-semibold text-cream backdrop-blur-sm">
                      {formatPrice(dish.price)}
                    </span>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal delay={0.1} className="mt-12 text-center">
          <a
            href="#menu"
            className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-7 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:border-ink hover:bg-ink hover:text-cream active:scale-[0.97]"
          >
            {t.specialties.cta}
            <span aria-hidden="true">→</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
