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
        viewBox="0 0 300 24"
        preserveAspectRatio="none"
        className={`absolute left-[-4%] -bottom-[0.55em] h-[0.8em] w-[108%] -rotate-[0.6deg] overflow-visible ${className}`}
      >
        {/* A thick pen, drawn fast: it lands with a small hook, runs a little
            uneven and bowed, thins as it goes and flicks up off the end. */}
        <path
          d="M5 12.5 C 40 10.2, 92 12.6, 150 13.4 C 208 14, 254 11.6, 288 6.4 Q 294 2.6 297.5 4.2 Q 298.5 7 293.5 10.6 C 258 16.6, 210 18.8, 150 19.2 C 92 19.6, 42 17.4, 9.5 19.6 Q 1 19 5 12.5 Z"
          fill="currentColor"
        />

      </svg>
    </span>
  );
}
