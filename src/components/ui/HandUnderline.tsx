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
        <path
          d="M4 13.5 C 48 7.5, 96 6, 150 8.2 S 252 12.4, 296 6.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

      </svg>
    </span>
  );
}
