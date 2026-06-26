import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { Ornament } from "./icons";
import { faqs } from "@/lib/faq";

export default function FAQ() {
  return (
    <section id="faq" className="relative bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Asymmetric layout: sticky heading left, answers right */}
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <div className="flex items-center gap-3 text-gold-deep">
                <Ornament className="h-5 w-5" />
                <span className="eyebrow">Good to Know</span>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                Questions, answered
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-sm text-lg text-ink-soft">
                Anything else? Message us on{" "}
                <a
                  href="https://wa.me/84798000953"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-terracotta underline-offset-4 hover:underline"
                >
                  WhatsApp
                </a>{" "}
                — we usually reply within the hour.
              </p>
            </Reveal>
          </div>

          {/* Always-visible Q&A list — better for reading and for SEO than a
              collapsed accordion. */}
          <Stagger className="divide-y divide-line" amount={0.08}>
            {faqs.map((item) => (
              <StaggerItem key={item.q} y={16}>
                <div className="py-6 first:pt-0">
                  <h3 className="flex gap-3 font-display text-xl font-medium text-ink">
                    <span aria-hidden="true" className="text-gold">
                      —
                    </span>
                    {item.q}
                  </h3>
                  <p className="mt-2 pl-7 leading-relaxed text-ink-soft">
                    {item.a.includes("Grandma's Soap House") ? (
                      <>
                        Yes — our sister shop,{" "}
                        <Link
                          href="/phu-quoc-soap"
                          className="font-medium text-terracotta underline-offset-4 hover:underline"
                        >
                          Grandma&apos;s Soap House
                        </Link>
                        , is right across the lane, with handmade natural soaps and
                        Vietnamese crafts.
                      </>
                    ) : (
                      item.a
                    )}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
