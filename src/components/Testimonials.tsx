"use client";

import { Reveal, Stagger, StaggerItem } from "./motion";
import { Ornament, Stars } from "./icons";
import { reviews } from "@/lib/reviews";
import { useT } from "@/lib/i18n/provider";

export default function Testimonials() {
  const t = useT();
  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-cream-deep py-24 sm:py-32"
    >
      {/* soft warm radial glow for depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, rgba(192,137,45,0.12), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal className="flex justify-center">
            <div className="flex items-center gap-3 text-gold-deep">
              <Ornament className="h-5 w-5" />
              <span className="eyebrow">{t.testimonials.eyebrow}</span>
              <Ornament className="h-5 w-5" />
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-4xl font-semibold text-ink sm:text-5xl">
              {t.testimonials.headingLead}
              <span className="italic text-gold-deep">{t.testimonials.headingAccent}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-lg text-ink-soft">
              {t.testimonials.sub}
            </p>
          </Reveal>
        </div>

        {/* Masonry wall — CSS columns let cards keep their natural height */}
        <Stagger
          className="mt-14 gap-5 [column-fill:_balance] sm:columns-2 lg:columns-3"
          amount={0.04}
        >
          {reviews.map((r) => (
            <StaggerItem key={r.name} className="mb-5 break-inside-avoid">
              <figure className="group rounded-2xl bg-paper p-6 shadow-[0_10px_30px_-12px_rgba(36,25,16,0.18)] ring-1 ring-line transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_18px_40px_-12px_rgba(36,25,16,0.28)]">
                <Stars className="h-4 text-gold" />
                <blockquote className="mt-4 font-display text-lg leading-relaxed text-ink">
                  “{r.quote}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                  <Monogram name={r.name} />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-ink">
                      {r.name}
                    </div>
                    <div className="truncate text-xs text-ink-faint">
                      {r.origin} · {t.testimonials.via} {r.source}
                    </div>
                  </div>
                  <span className="ml-auto whitespace-nowrap text-xs text-ink-faint">
                    {r.date}
                  </span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/** Initials avatar — avoids generic stock headshots */
function Monogram({ name }: { name: string }) {
  const initials = name
    .replace(/&.*/, "")
    .trim()
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-jade text-sm font-semibold text-gold-soft ring-1 ring-gold/30">
      {initials}
    </span>
  );
}
