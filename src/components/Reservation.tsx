"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { Reveal } from "./motion";
import { Ornament, WhatsAppIcon } from "./icons";
import { site } from "@/lib/site";
import { useT } from "@/lib/i18n/provider";

const PARTY = ["1", "2", "3", "4", "5", "6", "7", "8+"];

export default function Reservation() {
  const t = useT();
  const [form, setForm] = useState({
    name: "",
    date: "",
    service: "dinner" as "lunch" | "dinner",
    time: "",
    party: "2",
    phone: "",
    notes: "",
  });
  const [touched, setTouched] = useState(false);

  const nameOk = form.name.trim().length > 1;
  const dateOk = form.date !== "";
  const valid = nameOk && dateOk;

  const serviceLabel =
    form.service === "lunch" ? t.reservation.lunchOption : t.reservation.dinnerOption;

  function buildMessage() {
    const r = t.reservation;
    const lines = [
      r.msgGreeting,
      ``,
      `• ${r.msgName}: ${form.name}`,
      `• ${r.msgDate}: ${form.date}`,
      `• ${r.msgService}: ${serviceLabel}`,
      form.time ? `• ${r.msgTime}: ${form.time}` : "",
      `• ${r.msgGuests}: ${form.party}`,
      form.phone ? `• ${r.msgPhone}: ${form.phone}` : "",
      form.notes ? `• ${r.msgNotes}: ${form.notes}` : "",
    ].filter(Boolean);
    return lines.join("\n");
  }

  function submit(channel: "whatsapp" | "email", e: FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!valid) {
      document.getElementById("res-name")?.focus();
      return;
    }
    const msg = buildMessage();
    if (channel === "whatsapp") {
      window.open(
        `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`,
        "_blank",
        "noopener,noreferrer"
      );
    } else {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        `${t.reservation.msgSubject}${form.name}`
      )}&body=${encodeURIComponent(msg)}`;
    }
  }

  return (
    <section id="reserve" className="relative overflow-hidden py-24 sm:py-32">
      {/* Backdrop */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero/ambiance-night-1.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-night/85" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        {/* Intro */}
        <div className="text-cream">
          <Reveal>
            <div className="flex items-center gap-3 text-gold-soft">
              <Ornament className="h-5 w-5" />
              <span className="eyebrow">{t.reservation.eyebrow}</span>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              {t.reservation.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-md text-lg text-cream/75">
              {t.reservation.intro}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8 rounded-2xl border border-cream/15 bg-cream/5 p-5 backdrop-blur-sm">
              <p className="font-display text-lg italic text-gold-soft">
                {t.reservation.groupTitle}
              </p>
              <p className="mt-1 text-sm text-cream/70">
                {t.reservation.groupPre}
                <a href={`tel:${site.phones[1].tel}`} className="text-cream underline-offset-4 hover:underline">
                  {site.phones[1].label}
                </a>
                {t.reservation.groupPost}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Form card */}
        <Reveal delay={0.1}>
          <form className="rounded-[1.75rem] bg-paper p-6 shadow-2xl shadow-night/40 ring-1 ring-line sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field className="sm:col-span-2" label={t.reservation.labelName} required error={touched && !nameOk ? t.reservation.errName : undefined}>
                <input
                  id="res-name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder={t.reservation.phName}
                  className="res-input"
                />
              </Field>

              <Field label={t.reservation.labelDate} required error={touched && !dateOk ? t.reservation.errDate : undefined}>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="res-input"
                />
              </Field>

              <Field label={t.reservation.labelGuests}>
                <select
                  value={form.party}
                  onChange={(e) => setForm({ ...form, party: e.target.value })}
                  className="res-input"
                >
                  {PARTY.map((p) => (
                    <option key={p} value={p}>
                      {p} {p === "1" ? t.reservation.guest : t.reservation.guests}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label={t.reservation.labelService}>
                <select
                  value={form.service}
                  onChange={(e) =>
                    setForm({ ...form, service: e.target.value as "lunch" | "dinner" })
                  }
                  className="res-input"
                >
                  <option value="lunch">{t.reservation.lunchOption}</option>
                  <option value="dinner">{t.reservation.dinnerOption}</option>
                </select>
              </Field>

              <Field label={t.reservation.labelTime}>
                <input
                  type="time"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className="res-input"
                />
              </Field>

              <Field className="sm:col-span-2" label={t.reservation.labelPhone}>
                <input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder={t.reservation.phPhone}
                  className="res-input"
                />
              </Field>

              <Field className="sm:col-span-2" label={t.reservation.labelNotes}>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder={t.reservation.phNotes}
                  className="res-input resize-none"
                />
              </Field>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                onClick={(e) => submit("whatsapp", e)}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 text-sm font-semibold text-night transition-all duration-300 hover:brightness-105 hover:shadow-lg hover:shadow-[#25D366]/40 active:scale-[0.97]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                {t.reservation.sendWhatsApp}
              </button>
              <button
                type="submit"
                onClick={(e) => submit("email", e)}
                className="flex-1 rounded-full bg-ink px-6 py-4 text-sm font-semibold text-cream shadow-lg shadow-night/40 transition-all duration-300 hover:bg-ink-soft active:scale-[0.97]"
              >
                {t.reservation.sendEmail}
              </button>
            </div>
            <p className="mt-4 text-center text-xs text-ink-faint">
              {t.reservation.footnote}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  required,
  error,
  children,
  className = "",
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.15em] text-ink-soft">
        {label}
        {required && <span className="text-terracotta">*</span>}
      </span>
      {children}
      {error && (
        <span role="alert" className="mt-1 block text-xs font-medium text-terracotta">
          {error}
        </span>
      )}
    </label>
  );
}
