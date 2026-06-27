"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "./motion";
import { Ornament } from "./icons";
import { menu, formatPrice, accent, type Dish } from "@/lib/menu";
import { useLang } from "@/lib/i18n/provider";
import type { Lang } from "@/lib/i18n/config";

const EASE = [0.22, 1, 0.36, 1] as const;

function DishRow({ dish, lang }: { dish: Dish; lang: Lang }) {
  return (
    <li className="flex flex-col gap-0.5 py-3">
      <div className="flex items-baseline">
        <span className="font-display text-lg font-medium text-ink">{dish.name[lang]}</span>
        <span className="leader" aria-hidden="true" />
        <span className="font-display text-lg font-semibold tabular-nums text-terracotta">
          {formatPrice(dish.price)}
        </span>
      </div>
      <div className="flex items-baseline gap-2 text-sm">
        <span className="italic text-ink-faint">{accent(dish.name, lang)}</span>
        {dish.priceAlt && (
          <span className="text-ink-faint">
            · {dish.priceAlt.label[lang]} {formatPrice(dish.priceAlt.price)}
          </span>
        )}
      </div>
      {dish.tags?.map((tag) => (
        <span
          key={tag.en}
          className="mt-0.5 text-xs uppercase tracking-wider text-gold-deep"
        >
          {tag[lang]}
        </span>
      ))}
    </li>
  );
}

export default function Menu() {
  const { lang, t } = useLang();
  const [active, setActive] = useState(menu[0].id);
  const category = menu.find((c) => c.id === active)!;
  const featured = category.groups
    .flatMap((g) => g.dishes)
    .filter((d) => d.image)
    .slice(0, 3);

  return (
    <section id="menu" className="relative bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Heading */}
        <div className="text-center">
          <Reveal className="flex justify-center">
            <div className="flex items-center gap-3 text-gold-deep">
              <Ornament className="h-5 w-5" />
              <span className="eyebrow">{t.menu.eyebrow}</span>
              <Ornament className="h-5 w-5" />
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-4xl font-semibold text-ink sm:text-5xl">
              {t.menu.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-4 max-w-xl text-lg text-ink-soft">
              {t.menu.sub}
            </p>
          </Reveal>
        </div>

        {/* Tabs */}
        <Reveal delay={0.12}>
          <div
            role="tablist"
            aria-label={t.menu.categoriesAria}
            className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          >
            {menu.map((c) => {
              const selected = c.id === active;
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(c.id)}
                  className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 sm:px-7 sm:py-3 ${
                    selected ? "text-cream" : "text-ink-soft hover:text-ink"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="menu-tab"
                      className="absolute inset-0 rounded-full bg-terracotta"
                      transition={{ type: "spring", damping: 28, stiffness: 320 }}
                    />
                  )}
                  <span className="relative flex flex-col items-center leading-tight">
                    {c.title[lang]}
                    <span
                      className={`text-[0.62rem] font-normal italic ${
                        selected ? "text-gold-soft" : "text-ink-faint"
                      }`}
                    >
                      {accent(c.title, lang)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={category.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="mt-12"
          >
            <p className="mx-auto max-w-2xl text-center font-display text-xl italic text-ink-soft">
              {category.blurb[lang]}
            </p>

            {/* Featured photo strip */}
            {featured.length > 0 && (
              <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-5">
                {featured.map((d, i) => (
                  <motion.figure
                    key={d.name.en}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: EASE, delay: 0.1 + i * 0.08 }}
                    className="group relative overflow-hidden rounded-xl shadow-sm shadow-ink/10 ring-1 ring-line"
                  >
                    <div className="relative aspect-square">
                      <Image
                        src={d.image!}
                        alt={d.name[lang]}
                        fill
                        sizes="(max-width: 640px) 33vw, 22vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-night/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </div>
                    <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 p-3 text-cream opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="font-display text-sm font-medium">{d.name[lang]}</span>
                    </figcaption>
                  </motion.figure>
                ))}
              </div>
            )}

            {/* Dish lists */}
            <div className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2">
              {category.groups.map((group, gi) => (
                <div key={group.heading?.en ?? gi}>
                  {group.heading && (
                    <h3 className="mb-1 flex items-center gap-3 font-display text-sm font-semibold uppercase tracking-[0.18em] text-gold-deep">
                      {group.heading[lang]}
                      <span className="h-px flex-1 bg-line" />
                    </h3>
                  )}
                  <ul className="divide-y divide-line">
                    {group.dishes.map((dish) => (
                      <DishRow key={dish.name.en} dish={dish} lang={lang} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
