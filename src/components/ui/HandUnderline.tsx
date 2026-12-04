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
        {/* One stroke in a split second with a thick pen: heavy where it lands,
            near straight, angled slightly up, thinning to nothing as the pen
            lifts. No bow, no hook, no flick (Bart, 4 Dec: fast, not a wave). */}
        <path
          d="M3 12.4 Q 150 11.4 298.5 5.6 L 299 6.3 Q 150 16.4 4.5 17.8 Q 0.8 15.4 3 12.4 Z"
          fill="currentColor"
        />

      </svg>
    </span>
  );
}
