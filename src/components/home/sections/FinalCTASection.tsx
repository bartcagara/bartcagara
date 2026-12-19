import { TimePicker } from "@/components/home/TimePicker";
import { SectionBadge } from "@/components/ui/SectionBadge";
import type { FinalCTASectionProps } from "@/components/home/types";

/**
 * The decision: the page's main ask, after the questions and before the quiz.
 * Navy band, the promise as the heading, the live page's words, then the open
 * times, framed as on /book. The column stays over 768px wide, so Cal.com's
 * calendar, the box's backup, still shows dates and times side by side.
 */
export function FinalCTASection({ content }: FinalCTASectionProps) {
  return (
    <section id="calendar-section" className="bg-bleu-nuit text-white" aria-labelledby="final-cta-title">
      <div className="max-w-[976px] mx-auto px-6 py-16 lg:px-12 lg:py-28">
        <div className="max-w-[720px]">
          <SectionBadge variant="light">{content.label}</SectionBadge>
          <h2 id="final-cta-title" className="heading-section">
            {content.title}
          </h2>
          <p className="mt-6 text-body text-white/80">{content.intro}</p>
        </div>

        <div id="book-call" className="mt-12 scroll-mt-[88px] md:scroll-mt-[104px] border-2 border-white bg-white shadow-[3px_3px_0_0_var(--bleu-accent)] overflow-hidden">
          <TimePicker loadWhenNear />
        </div>
      </div>
    </section>
  );
}
