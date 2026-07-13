"use client";

import Image from "next/image";
import { Instagram, MapPin } from "lucide-react";
import { WhatsAppIcon } from "./icons";
import { nav, site } from "@/lib/site";
import { useT } from "@/lib/i18n/provider";

export default function Footer() {
  const t = useT();
  return (
    <footer className="bg-night text-cream/80">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="relative h-12 w-12 overflow-hidden rounded-full ring-1 ring-gold/40">
                <Image
                  src="/images/brand/logo.png"
                  alt="Grandma's Kitchen logo"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <div className="leading-tight">
                <p className="font-display text-lg font-semibold text-cream">
                  Grandma&apos;s Kitchen
                </p>
                <p className="text-xs uppercase tracking-[0.22em] text-gold-soft">
                  Bếp Bà Ngoại
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/65">
              {t.footer.taglinePre}
              {site.since}
              {t.footer.taglinePost}
            </p>
          </div>

          {/* Explore */}
          <div className="md:justify-self-center">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-soft">
              {t.footer.explore}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={`/${item.href}`} className="transition-colors hover:text-cream">
                    {t.nav[item.key]}
                  </a>
                </li>
              ))}
              <li>
                <a href="/#reserve" className="transition-colors hover:text-cream">
                  {t.footer.reservations}
                </a>
              </li>
              <li>
                <a href="/grandmas-corner" className="transition-colors hover:text-cream">
                  {t.footer.corner}
                </a>
              </li>
              <li>
                <a href="/phu-quoc-guide" className="transition-colors hover:text-cream">
                  {t.footer.guide}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-soft">
              {t.footer.visitContact}
            </h3>
            <address className="mt-4 space-y-3 text-sm not-italic">
              <a
                href={site.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 transition-colors hover:text-cream"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft" strokeWidth={1.6} />
                <span>
                  {site.address.line1}, {site.address.line2}
                </span>
              </a>
              <p className="pl-6">
                {t.visit.days}
                <br />
                {site.hours.lunch} &amp; {site.hours.dinner}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-cream/10 px-3.5 py-2 text-xs font-medium transition-colors hover:bg-cream/20"
                >
                  <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                </a>
                <a
                  href={site.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-cream/10 px-3.5 py-2 text-xs font-medium transition-colors hover:bg-cream/20"
                >
                  <Instagram className="h-4 w-4" strokeWidth={1.6} /> Instagram
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-6 text-xs text-cream/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Grandma&apos;s Kitchen · Bếp Bà Ngoại.{" "}
            {t.footer.rights}
          </p>
          <p>Dương Đông · Phú Quốc · Vietnam</p>
        </div>
      </div>
    </footer>
  );
}
