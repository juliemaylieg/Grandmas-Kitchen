import { Ornament } from "./icons";

const words = [
  "Homemade Daily",
  "Vietnamese & French",
  "Phú Quốc Fish Sauce",
  "Garden-Fresh",
  "Since 2019",
  "Family Recipes",
  "Lantern-Lit Terrace",
];

export default function Marquee() {
  return (
    <div className="relative flex overflow-hidden border-y border-line bg-jade py-4 text-gold-soft">
      <div className="flex shrink-0 animate-[var(--animate-marquee)] items-center gap-8 pr-8">
        {[...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-display text-lg italic tracking-wide whitespace-nowrap">
              {w}
            </span>
            <Ornament className="h-5 w-5 text-gold" />
          </span>
        ))}
      </div>
      {/* duplicate for seamless loop */}
      <div
        className="flex shrink-0 animate-[var(--animate-marquee)] items-center gap-8 pr-8"
        aria-hidden="true"
      >
        {[...words, ...words].map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-display text-lg italic tracking-wide whitespace-nowrap">
              {w}
            </span>
            <Ornament className="h-5 w-5 text-gold" />
          </span>
        ))}
      </div>
    </div>
  );
}
