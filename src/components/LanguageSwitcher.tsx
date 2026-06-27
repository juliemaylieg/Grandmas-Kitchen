"use client";

import { useEffect, useRef, useState } from "react";
import { Globe, Check } from "lucide-react";
import { LANGS } from "@/lib/i18n/config";
import { useLang } from "@/lib/i18n/provider";

type Tone = "light" | "dark";

/**
 * Compact language picker: a globe button showing the current language that
 * opens a small menu. `tone` adapts it to dark (over photos) or light
 * (over cream) backgrounds.
 */
export default function LanguageSwitcher({
  tone = "dark",
  className = "",
}: {
  tone?: Tone;
  className?: string;
}) {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current = LANGS.find((l) => l.code === lang)!;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const triggerColor =
    tone === "dark"
      ? "text-cream/85 hover:text-cream"
      : "text-ink-soft hover:text-ink";

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-1.5 text-sm font-medium transition-colors duration-300 ${triggerColor}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Change language"
      >
        <Globe className="h-4 w-4" strokeWidth={1.6} />
        <span>{current.short}</span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-[120] mt-2 min-w-[9.5rem] overflow-hidden rounded-xl border border-line bg-cream py-1 shadow-xl shadow-ink/20"
        >
          {LANGS.map((l) => {
            const active = l.code === lang;
            return (
              <button
                key={l.code}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  setLang(l.code);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm transition-colors hover:bg-cream-deep ${
                  active ? "font-semibold text-ink" : "text-ink-soft"
                }`}
              >
                <span>{l.label}</span>
                {active ? (
                  <Check className="h-4 w-4 text-terracotta" strokeWidth={2} />
                ) : (
                  <span className="text-xs text-ink-faint">{l.short}</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
