"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { Reveal } from "./motion";
import { Ornament, WhatsAppIcon } from "./icons";
import { site } from "@/lib/site";

const PARTY = ["1", "2", "3", "4", "5", "6", "7", "8+"];
const SERVICE = ["Lunch (11:00–15:00)", "Dinner (17:00–22:00)"];

export default function Reservation() {
  const [form, setForm] = useState({
    name: "",
    date: "",
    service: SERVICE[1],
    time: "",
    party: "2",
    phone: "",
    notes: "",
  });
  const [touched, setTouched] = useState(false);

  const nameOk = form.name.trim().length > 1;
  const dateOk = form.date !== "";
  const valid = nameOk && dateOk;

  function buildMessage() {
    const lines = [
      `Hello Grandma's Kitchen! I'd like to book a table.`,
      ``,
      `• Name: ${form.name}`,
      `• Date: ${form.date}`,
      `• Service: ${form.service}`,
      form.time ? `• Preferred time: ${form.time}` : "",
      `• Guests: ${form.party}`,
      form.phone ? `• Phone: ${form.phone}` : "",
      form.notes ? `• Notes: ${form.notes}` : "",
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
        `Table reservation — ${form.name}`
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
              <span className="eyebrow">Reservations</span>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-4xl font-semibold leading-tight sm:text-5xl">
              Reserve your table
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-md text-lg text-cream/75">
              Tell us when you&apos;re coming and we&apos;ll have a spot ready under
              the lanterns. Send the request straight to our team on WhatsApp — or by
              email. We confirm every booking personally.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8 rounded-2xl border border-cream/15 bg-cream/5 p-5 backdrop-blur-sm">
              <p className="font-display text-lg italic text-gold-soft">
                Large group or special occasion?
              </p>
              <p className="mt-1 text-sm text-cream/70">
                Call us directly at{" "}
                <a href={`tel:${site.phones[1].tel}`} className="text-cream underline-offset-4 hover:underline">
                  {site.phones[1].label}
                </a>{" "}
                and we&apos;ll arrange the table.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Form card */}
        <Reveal delay={0.1}>
          <form className="rounded-[1.75rem] bg-paper p-6 shadow-2xl shadow-night/40 ring-1 ring-line sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field className="sm:col-span-2" label="Name" required error={touched && !nameOk ? "Please tell us your name" : undefined}>
                <input
                  id="res-name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="res-input"
                />
              </Field>

              <Field label="Date" required error={touched && !dateOk ? "Choose a date" : undefined}>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="res-input"
                />
              </Field>

              <Field label="Guests">
                <select
                  value={form.party}
                  onChange={(e) => setForm({ ...form, party: e.target.value })}
                  className="res-input"
                >
                  {PARTY.map((p) => (
                    <option key={p} value={p}>
                      {p} {p === "1" ? "guest" : "guests"}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Service">
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="res-input"
                >
                  {SERVICE.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Preferred time">
                <input
                  type="time"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className="res-input"
                />
              </Field>

              <Field className="sm:col-span-2" label="Phone (optional)">
                <input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="So we can confirm with you"
                  className="res-input"
                />
              </Field>

              <Field className="sm:col-span-2" label="Notes (optional)">
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Allergies, high chair, vegetarian, a window seat…"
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
                Send via WhatsApp
              </button>
              <button
                type="submit"
                onClick={(e) => submit("email", e)}
                className="flex-1 rounded-full bg-ink px-6 py-4 text-sm font-semibold text-cream shadow-lg shadow-night/40 transition-all duration-300 hover:bg-ink-soft active:scale-[0.97]"
              >
                Send via Email
              </button>
            </div>
            <p className="mt-4 text-center text-xs text-ink-faint">
              This opens your messaging app with the details filled in — no account
              needed. We reply to confirm.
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
