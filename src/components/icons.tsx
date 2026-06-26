import type { SVGProps } from "react";

/** WhatsApp glyph (not in lucide) */
export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.515 5.26l-.999 3.648 3.973-1.042zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
    </svg>
  );
}

/** Small lantern / star ornament used as a section motif */
export function Ornament(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" {...props}>
      <path
        d="M24 4l2.9 6.6L34 8l-2.6 7.1L38 18l-6.4 3 6.4 3-6.6 2.9L34 34l-7.1-2.6L24 38l-2.9-6.6L14 34l2.6-7.1L10 24l6.6-2.9L10 18l7.1.1L14 8l7.1 2.6L24 4z"
        fill="currentColor"
        opacity="0.18"
      />
      <path
        d="M24 14l1.6 3.9 4.2.3-3.2 2.7 1 4.1L24 22.9l-3.6 2.2 1-4.1-3.2-2.7 4.2-.3L24 14z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Five-star rating row (filled) */
export function Stars({ count = 5, ...props }: { count?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox={`0 0 ${count * 20} 20`}
      fill="currentColor"
      aria-label={`${count} out of 5 stars`}
      role="img"
      {...props}
    >
      {Array.from({ length: count }).map((_, i) => (
        <path
          key={i}
          transform={`translate(${i * 20}, 0)`}
          d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.51L10 14.6l-4.95 2.6.94-5.5-4-3.9 5.53-.8L10 1.5z"
        />
      ))}
    </svg>
  );
}

/** Bar of soap with bubbles — for the soap-house pages */
export function SoapBar(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" {...props}>
      <rect
        x="7"
        y="20"
        width="34"
        height="20"
        rx="6"
        fill="currentColor"
        opacity="0.16"
      />
      <rect
        x="7"
        y="20"
        width="34"
        height="20"
        rx="6"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M12 26c2.5-1.4 6-1.4 8.5 0"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle cx="31" cy="13" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="38" cy="9" r="2.4" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="24" cy="9" r="2" stroke="currentColor" strokeWidth="1.3" opacity="0.8" />
    </svg>
  );
}

/** A row of paper-lantern strings for decorative use */
export function LanternString(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 60" fill="none" aria-hidden="true" {...props}>
      <path d="M0 6h200" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      {[24, 64, 104, 144, 184].map((x, i) => (
        <g key={x} opacity={0.85}>
          <line x1={x} y1="6" x2={x} y2="16" stroke="currentColor" strokeWidth="1" />
          <ellipse
            cx={x}
            cy={i % 2 ? 30 : 26}
            rx="9"
            ry="12"
            fill="currentColor"
            opacity={i % 2 ? 0.5 : 0.7}
          />
        </g>
      ))}
    </svg>
  );
}
