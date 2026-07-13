"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";
import { useT } from "@/lib/i18n/provider";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Nav() {
  const t = useT();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
      className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${
        scrolled
          ? "bg-cream/85 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-3"
          aria-label="Grandma's Kitchen — home"
        >
          <span className="relative h-10 w-10 overflow-hidden rounded-full ring-1 ring-gold/40 sm:h-12 sm:w-12">
            <Image
              src="/images/brand/logo.png"
              alt=""
              fill
              sizes="48px"
              className="object-cover"
              priority
            />
          </span>
          <span
            className={`flex flex-col leading-none transition-colors duration-500 ${
              scrolled ? "text-ink" : "text-cream"
            }`}
          >
            <span className="font-display text-base font-semibold sm:text-lg">
              Grandma&apos;s Kitchen
            </span>
            <span
              className={`mt-0.5 text-[0.62rem] uppercase tracking-[0.25em] transition-colors duration-500 ${
                scrolled ? "text-gold-deep" : "text-gold-soft"
              }`}
            >
              Bếp Bà Ngoại · Phú Quốc
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-9 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`group relative text-sm font-medium transition-colors duration-300 ${
                scrolled ? "text-ink-soft hover:text-ink" : "text-cream/85 hover:text-cream"
              }`}
            >
              {t.nav[item.key]}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <Link
            href="/grandmas-corner"
            className={`group relative text-sm font-medium transition-colors duration-300 ${
              scrolled ? "text-ink-soft hover:text-ink" : "text-cream/85 hover:text-cream"
            }`}
          >
            {t.nav.corner}
            <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link
            href="/phu-quoc-guide"
            className={`group relative text-sm font-medium transition-colors duration-300 ${
              scrolled ? "text-ink-soft hover:text-ink" : "text-cream/85 hover:text-cream"
            }`}
          >
            {t.nav.guide}
            <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
          </Link>
          <LanguageSwitcher tone={scrolled ? "light" : "dark"} />
          <a
            href="#reserve"
            className="rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-cream shadow-sm shadow-terracotta-deep/25 transition-all duration-300 hover:bg-terracotta-deep hover:shadow-md hover:shadow-terracotta-deep/35 active:scale-[0.97]"
          >
            {t.common.reserve}
          </a>
        </div>

        {/* Mobile toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <LanguageSwitcher tone={scrolled ? "light" : "dark"} />
          <button
            type="button"
            onClick={() => setOpen(true)}
            className={scrolled ? "text-ink" : "text-cream"}
            aria-label="Open menu"
          >
            <Menu className="h-7 w-7" strokeWidth={1.5} />
          </button>
        </div>
      </nav>
      </header>

      {/* Mobile sheet — rendered outside <header> so the header's
          backdrop-filter (added on scroll) doesn't become the containing
          block for this fixed overlay and collapse its height. */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[110] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-night/70 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="absolute right-0 top-0 flex h-full w-[78%] max-w-sm flex-col bg-cream px-7 pb-10 pt-6 shadow-2xl shadow-ink/25"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 260 }}
            >
              <div className="flex items-center justify-between">
                <span className="eyebrow text-gold-deep">{t.nav.menuLabel}</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="text-ink"
                  aria-label="Close menu"
                >
                  <X className="h-7 w-7" strokeWidth={1.5} />
                </button>
              </div>

              <div className="mt-10 flex flex-col gap-1">
                {nav.map((item, i) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="border-b border-line py-4 font-display text-2xl text-ink"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + i * 0.06 }}
                  >
                    {t.nav[item.key]}
                  </motion.a>
                ))}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + nav.length * 0.06 }}
                >
                  <Link
                    href="/grandmas-corner"
                    onClick={() => setOpen(false)}
                    className="block border-b border-line py-4 font-display text-2xl text-ink"
                  >
                    {t.nav.corner}
                  </Link>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + (nav.length + 1) * 0.06 }}
                >
                  <Link
                    href="/phu-quoc-guide"
                    onClick={() => setOpen(false)}
                    className="block border-b border-line py-4 font-display text-2xl text-ink"
                  >
                    {t.nav.guide}
                  </Link>
                </motion.div>
              </div>

              <a
                href="#reserve"
                onClick={() => setOpen(false)}
                className="mt-auto rounded-full bg-terracotta px-6 py-4 text-center font-semibold text-cream shadow-lg shadow-terracotta-deep/30 transition-transform duration-200 active:scale-[0.97]"
              >
                {t.common.reserve}
              </a>
              <p className="mt-5 text-center text-sm text-ink-soft">
                {t.visit.days} · {site.hours.lunch} & {site.hours.dinner}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
