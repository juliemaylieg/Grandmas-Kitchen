"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { Ornament } from "./icons";

const EASE = [0.22, 1, 0.36, 1] as const;

type Shot = { src: string; alt: string; span: string };

const shots: Shot[] = [
  {
    src: "/images/gallery/facade.jpg",
    alt: "Lantern-draped facade of Grandma's Kitchen by day",
    span: "row-span-2",
  },
  {
    src: "/images/gallery/banquet.jpg",
    alt: "Guests sharing a long banquet table under warm lights",
    span: "",
  },
  {
    src: "/images/gallery/produce.jpg",
    alt: "Baskets of fresh island vegetables and fruit",
    span: "",
  },
  {
    src: "/images/gallery/dining-wide.jpg",
    alt: "The yellow dining room with thatched roof and vintage motorbike",
    span: "col-span-2",
  },
  {
    src: "/images/gallery/window.jpg",
    alt: "Window display of clay teapots, plants and a red fan",
    span: "row-span-2",
  },
  {
    src: "/images/gallery/spring-rolls-plate.jpg",
    alt: "Golden fried spring rolls with herbs on a bamboo tray",
    span: "",
  },
  {
    src: "/images/gallery/bar.jpg",
    alt: "Cosy bar corner with hanging lanterns and bottles",
    span: "",
  },
  {
    src: "/images/gallery/street.jpg",
    alt: "Quiet island lane with lanterns leading to the restaurant",
    span: "col-span-2",
  },
  {
    src: "/images/gallery/garden-view.jpg",
    alt: "Dining room ceramics shelf framed by garden light from the windows",
    span: "col-span-2",
  },
  {
    src: "/images/gallery/window-frames.jpg",
    alt: "Hanging plants in a barred window beneath family sketches",
    span: "row-span-2",
  },
  {
    src: "/images/gallery/roast-chicken.jpg",
    alt: "Whole roasted chicken with herbs, cucumber and dipping sauce",
    span: "",
  },
  {
    src: "/images/gallery/banh-xeo.jpg",
    alt: "Crispy Vietnamese bánh xèo pancake with fresh herbs",
    span: "",
  },
  {
    src: "/images/gallery/banh-beo-spread.jpg",
    alt: "A banana-leaf spread of steamed bánh bèo rice cakes for the table",
    span: "col-span-2",
  },
  {
    src: "/images/gallery/pork-platter.jpg",
    alt: "Grilled pork with rice noodles and herbs on a woven tray",
    span: "",
  },
  {
    src: "/images/gallery/dining-empty.jpg",
    alt: "The dining room by daylight, lanterns lit beneath the thatched roof",
    span: "col-span-2",
  },
];

export default function Gallery() {
  const [index, setIndex] = useState<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(
    () => setIndex((i) => (i === null ? i : (i - 1 + shots.length) % shots.length)),
    []
  );
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % shots.length)),
    []
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, prev, next]);

  return (
    <section id="gallery" className="relative bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal className="flex justify-center">
            <div className="flex items-center gap-3 text-gold-deep">
              <Ornament className="h-5 w-5" />
              <span className="eyebrow">A Look Inside</span>
              <Ornament className="h-5 w-5" />
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-4xl font-semibold text-ink sm:text-5xl">
              Lanterns, herbs & a yellow dining room
            </h2>
          </Reveal>
        </div>

        <Stagger
          className="mt-14 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[210px] sm:gap-4 lg:grid-cols-4"
          amount={0.05}
        >
          {shots.map((shot, i) => (
            <StaggerItem key={shot.src} className={shot.span}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="group relative h-full w-full overflow-hidden rounded-2xl ring-1 ring-line"
                aria-label={`Open image: ${shot.alt}`}
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-night/0 transition-colors duration-300 group-hover:bg-night/20" />
              </button>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {index !== null && (
          <motion.div
            className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-night/90 backdrop-blur-sm" onClick={close} />

            <button
              onClick={close}
              className="absolute right-4 top-4 z-10 rounded-full bg-cream/10 p-2.5 text-cream transition-colors hover:bg-cream/20 sm:right-6 sm:top-6"
              aria-label="Close"
            >
              <X className="h-6 w-6" strokeWidth={1.5} />
            </button>

            <button
              onClick={prev}
              className="absolute left-3 z-10 rounded-full bg-cream/10 p-2.5 text-cream transition-colors hover:bg-cream/20 sm:left-6"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-7 w-7" strokeWidth={1.5} />
            </button>
            <button
              onClick={next}
              className="absolute right-3 z-10 rounded-full bg-cream/10 p-2.5 text-cream transition-colors hover:bg-cream/20 sm:right-6"
              aria-label="Next image"
            >
              <ChevronRight className="h-7 w-7" strokeWidth={1.5} />
            </button>

            <motion.figure
              key={index}
              className="relative z-[1] flex max-h-full max-w-5xl flex-col items-center"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <div className="relative overflow-hidden rounded-xl shadow-2xl shadow-night/50">
                <Image
                  src={shots[index].src}
                  alt={shots[index].alt}
                  width={1400}
                  height={1000}
                  sizes="90vw"
                  className="max-h-[78vh] w-auto object-contain"
                />
              </div>
              <figcaption className="mt-4 max-w-xl text-center text-sm text-cream/80">
                {shots[index].alt}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
