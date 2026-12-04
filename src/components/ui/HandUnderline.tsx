import type { ReactNode } from "react";

/**
 * HandUnderline: a phrase with a hand-drawn stroke under it (Bart, 2 Dec:
 * "this handwritten underline under the last restart"). The stroke is an SVG
 * that stretches with the phrase, so it fits any width and wraps with it.
 * `className` sets the stroke colour through `text-*` (currentColor).
 */
export function HandUnderline({ children, className = "text-white" }: { children: ReactNode; className?: string }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden
        viewBox="0 0 300 20"
        preserveAspectRatio="none"
        className={`absolute left-[-3%] -bottom-[0.42em] h-[0.6em] w-[106%] overflow-visible ${className}`}
      >
        {/* One fast marker stroke: heavy where the pen lands, thinning as it
            flicks off, drifting slightly up to the right. No wave. */}
        <path
          d="M3 10.5 Q 150 8.6 297 5.2 Q 298.5 5.8 297 6.4 Q 150 12.6 4 15.2 Q 0.5 12.8 3 10.5 Z"
          fill="currentColor"
        />

      </svg>
    </span>
  );
}
