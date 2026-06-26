"use client";

import { Clock, MapPin, Phone, Mail, Instagram } from "lucide-react";
import { Reveal } from "./motion";
import { Ornament, WhatsAppIcon } from "./icons";
import { site } from "@/lib/site";

export default function Visit() {
  return (
    <section id="visit" className="relative bg-jade-deep py-24 text-cream sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-stretch gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Info */}
          <div>
            <Reveal>
              <div className="flex items-center gap-3 text-gold-soft">
                <Ornament className="h-5 w-5" />
                <span className="eyebrow">Find Us</span>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-4xl font-semibold sm:text-5xl">
                Come for dinner under the lanterns
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 max-w-md text-lg text-cream/75">
                Tucked just off Trần Hưng Đạo in Dương Đông — a short ride from the
                night market and the main beaches.
              </p>
            </Reveal>

            <div className="mt-10 space-y-6">
              <Reveal delay={0.12}>
                <InfoRow icon={<Clock className="h-5 w-5" strokeWidth={1.6} />} title="Opening Hours">
                  <p className="text-cream/85">{site.hours.days}</p>
                  <p className="mt-1 font-display text-lg">
                    Lunch {site.hours.lunch}
                    <span className="mx-2 text-gold-soft">·</span>
                    Dinner {site.hours.dinner}
                  </p>
                </InfoRow>
              </Reveal>

              <Reveal delay={0.16}>
                <InfoRow icon={<MapPin className="h-5 w-5" strokeWidth={1.6} />} title="Address">
                  <p className="text-cream/85">{site.address.line1}</p>
                  <p className="text-cream/85">{site.address.line2}</p>
                  <a
                    href={site.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-gold-soft underline-offset-4 hover:underline"
                  >
                    Open in Google Maps →
                  </a>
                </InfoRow>
              </Reveal>

              <Reveal delay={0.2}>
                <InfoRow icon={<Phone className="h-5 w-5" strokeWidth={1.6} />} title="Reservations & Takeaway">
                  <div className="flex flex-wrap gap-x-5 gap-y-1">
                    {site.phones.map((p) => (
                      <a
                        key={p.tel}
                        href={`tel:${p.tel}`}
                        className="font-display text-lg text-cream hover:text-gold-soft"
                      >
                        {p.label}
                      </a>
                    ))}
                  </div>
                </InfoRow>
              </Reveal>
            </div>

            {/* Quick contact buttons */}
            <Reveal delay={0.24}>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-night transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
                >
                  <WhatsAppIcon className="h-5 w-5" /> WhatsApp
                </a>
                <a
                  href={site.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-5 py-3 text-sm font-semibold text-cream ring-1 ring-cream/20 transition-colors hover:bg-cream/20"
                >
                  <Instagram className="h-5 w-5" strokeWidth={1.6} /> @{site.instagram.handle}
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-5 py-3 text-sm font-semibold text-cream ring-1 ring-cream/20 transition-colors hover:bg-cream/20"
                >
                  <Mail className="h-5 w-5" strokeWidth={1.6} /> Email
                </a>
              </div>
            </Reveal>
          </div>

          {/* Map */}
          <Reveal delay={0.1} className="min-h-[340px] lg:min-h-0">
            <div className="h-full overflow-hidden rounded-[1.5rem] shadow-2xl shadow-night/30 ring-1 ring-cream/15">
              <iframe
                title="Map to Grandma's Kitchen, Phú Quốc"
                src={site.mapEmbed}
                className="h-full min-h-[340px] w-full grayscale-[0.15]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream/10 text-gold-soft ring-1 ring-cream/15">
        {icon}
      </span>
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-soft">
          {title}
        </h3>
        <div className="mt-1.5">{children}</div>
      </div>
    </div>
  );
}
