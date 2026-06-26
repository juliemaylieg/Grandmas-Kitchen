import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";
import Footer from "@/components/Footer";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { Ornament, SoapBar, WhatsAppIcon } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Grandma's Soap House · Handmade Soaps & Vietnamese Crafts · Phú Quốc",
  description:
    "Grandma's Soap House — handmade natural soaps and authentic Vietnamese souvenirs, right across the lane from Grandma's Kitchen in Dương Đông, Phú Quốc.",
  openGraph: {
    title: "Grandma's Soap House · Phú Quốc",
    description:
      "Handmade natural soaps and Vietnamese crafts, across from Grandma's Kitchen.",
    images: [{ url: "/images/gallery/window.jpg" }],
  },
};

const soaps = [
  {
    name: "Lemongrass",
    nameVi: "Sả",
    note: "Bright and uplifting, pressed with island-grown lemongrass.",
    swatch: "var(--color-jade)",
    text: "var(--color-gold-soft)",
  },
  {
    name: "Charcoal Detox",
    nameVi: "Than hoạt tính",
    note: "Bamboo charcoal to draw out the day — gentle on the skin.",
    swatch: "var(--color-night)",
    text: "var(--color-gold-soft)",
  },
  {
    name: "Sesame Nourish",
    nameVi: "Mè dưỡng ẩm",
    note: "Cold-pressed sesame oil for a soft, nourishing lather.",
    swatch: "var(--color-gold)",
    text: "var(--color-night)",
  },
];

const crafts = [
  { name: "Áo dài", note: "Traditional dresses" },
  { name: "Nón lá", note: "Conical hats" },
  { name: "Hand-woven textiles", note: "Natural fibres" },
  { name: "Bamboo crafts", note: "Baskets & ware" },
  { name: "Ceramics", note: "Hand-thrown pieces" },
  { name: "Home décor", note: "Natural materials" },
];

function SoapHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 text-sm font-medium text-cream/85 transition-colors hover:text-cream"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
          <span className="hidden sm:inline">Grandma&apos;s Kitchen</span>
          <span className="sm:hidden">Restaurant</span>
        </Link>
        <span className="hidden font-display text-base italic text-gold-soft sm:inline">
          Grandma&apos;s Soap House
        </span>
        <Link
          href="/#reserve"
          className="rounded-full bg-cream/10 px-4 py-2 text-sm font-semibold text-cream ring-1 ring-cream/25 backdrop-blur-sm transition-colors hover:bg-cream/20"
        >
          Reserve a Table
        </Link>
      </nav>
    </header>
  );
}

export default function SoapHouse() {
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
                <span className="eyebrow">Our Sister Shop · Phú Quốc</span>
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
                Handmade natural soaps and authentic Vietnamese crafts — made the
                slow way, just across the lane from the kitchen.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#visit-soap"
                  className="rounded-full bg-terracotta px-7 py-3.5 text-center text-sm font-semibold text-cream shadow-lg transition-[transform,background-color] duration-300 hover:bg-terracotta-deep active:scale-[0.98]"
                >
                  Come have a look
                </a>
                <a
                  href="#shelf"
                  className="rounded-full border border-cream/30 px-7 py-3.5 text-center text-sm font-semibold text-cream transition-colors duration-300 hover:bg-cream/10"
                >
                  See what we make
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
                  <span className="eyebrow">The Idea</span>
                </div>
                <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                  A little house of Vietnamese
                  <span className="italic text-gold-deep"> craft</span>
                </h2>
              </div>
            </Reveal>
            <div className="lg:pt-4">
              <Reveal delay={0.05}>
                <p className="text-lg leading-relaxed text-ink-soft">
                  Every bar of soap is made by hand from 100% natural ingredients,
                  using traditional Vietnamese techniques. No shortcuts, no synthetic
                  fragrance — just lemongrass, charcoal and cold-pressed oils.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                  Alongside the soaps we gather pieces from talented artisans across
                  the country — textiles, bamboo, ceramics — so a little of Vietnam&apos;s
                  craft heritage travels home with you.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <dl className="mt-9 grid grid-cols-3 gap-6 border-t border-line pt-8">
                  {[
                    { n: "100%", l: "Natural ingredients" },
                    { n: "Handmade", l: "In small batches" },
                    { n: "Local", l: "Vietnamese artisans" },
                  ].map((s) => (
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
                  <span className="eyebrow">On the Shelf</span>
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-5 font-display text-4xl font-semibold text-ink sm:text-5xl">
                  Three soaps, made the slow way
                </h2>
              </Reveal>
            </div>

            <Stagger className="mt-14 grid gap-6 sm:grid-cols-3" amount={0.15}>
              {soaps.map((s, i) => (
                <StaggerItem
                  key={s.name}
                  className={i === 1 ? "sm:mt-10" : i === 2 ? "sm:mt-5" : ""}
                >
                  <article className="group overflow-hidden rounded-[1.5rem] bg-paper ring-1 ring-line transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-18px_rgba(36,25,16,0.28)]">
                    {/* tactile colour panel — stands in for product photography */}
                    <div
                      className="relative flex aspect-[4/5] items-center justify-center overflow-hidden"
                      style={{ backgroundColor: s.swatch, color: s.text }}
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
                        {s.nameVi}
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
              ))}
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
                    <span className="eyebrow">Souvenirs</span>
                  </div>
                  <h2 className="mt-5 font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                    A story in every piece
                  </h2>
                  <p className="mt-5 max-w-sm text-lg text-ink-soft">
                    Authentic Vietnamese crafts, each made by hand — the kind of
                    keepsake worth carrying home.
                  </p>
                </div>
              </Reveal>

              <Stagger className="grid grid-cols-2 gap-4 sm:grid-cols-3" amount={0.1}>
                {crafts.map((c) => (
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
                Right across from the kitchen
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mx-auto mt-5 max-w-xl text-lg text-cream/80">
                Find us at {site.address.line1}, {site.address.line2}. Come browse
                before or after dinner — and say hello.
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
                  <MapPin className="h-5 w-5" strokeWidth={1.7} /> Open in Google Maps
                </a>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-semibold text-night transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
                >
                  <WhatsAppIcon className="h-5 w-5" /> Message us
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <Link
                href="/"
                className="mt-8 inline-flex items-center gap-2 text-sm text-gold-soft underline-offset-4 hover:underline"
              >
                <ArrowLeft className="h-4 w-4" /> Back to the restaurant
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
