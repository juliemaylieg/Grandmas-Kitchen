"use client";

import Link from "next/link";
import { Ornament } from "@/components/icons";
import { site } from "@/lib/site";
import { useT } from "@/lib/i18n/provider";

export default function NotFound() {
  const t = useT();
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-night px-6 text-center text-cream">
      <div className="flex items-center gap-3 text-gold-soft">
        <Ornament className="h-5 w-5" />
        <span className="eyebrow">{t.notFound.eyebrow}</span>
        <Ornament className="h-5 w-5" />
      </div>

      <h1 className="mt-6 font-display text-6xl font-semibold sm:text-7xl">404</h1>

      <p className="mt-5 max-w-md text-lg text-cream/75">
        {t.notFound.body}
      </p>

      <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
        <Link
          href="/"
          className="w-full rounded-full bg-terracotta px-8 py-4 text-sm font-semibold tracking-wide text-cream shadow-lg shadow-terracotta-deep/30 transition-all duration-300 hover:bg-terracotta-deep hover:shadow-xl hover:shadow-terracotta-deep/40 active:scale-[0.97] sm:w-auto"
        >
          {t.notFound.back}{site.name}
        </Link>
        <a
          href={`tel:${site.phones[1].tel}`}
          className="w-full rounded-full border border-cream/40 px-8 py-4 text-sm font-semibold tracking-wide text-cream backdrop-blur-sm transition-all duration-300 hover:border-cream hover:bg-cream/10 active:scale-[0.97] sm:w-auto"
        >
          {t.notFound.call}
        </a>
      </div>
    </main>
  );
}
