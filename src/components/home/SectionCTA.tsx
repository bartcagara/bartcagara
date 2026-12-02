import { CTAButton } from "@/components/ui/CTAButton";
import { BOOK_BUTTON } from "@/data/homepage-content";

/**
 * The booking button between sections, so a man on a phone never has to
 * scroll back to the top or down to the calendar to book (Fable's review,
 * 2 Dec: the phone had one button in the hero, then nothing for ~20 screens).
 */
export function SectionCTA({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <div className="mt-12 lg:mt-16">
      <CTAButton cal variant={tone === "dark" ? "light" : "dark"}>{BOOK_BUTTON}</CTAButton>
    </div>
  );
}
