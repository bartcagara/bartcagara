import Image from "next/image";
import { CTAButton } from "@/components/ui/CTAButton";
import { TiltedLabel } from "@/components/ui/TiltedLabel";
import { HandUnderline } from "@/components/ui/HandUnderline";
import type { HeroSectionProps } from "@/components/home/types";

/**
 * The hero: one statement, centred, with room around it (Bart, 2 Dec: "making
 * a statement and letting it breathe"; layout from Fable's round). Four
 * things only: the headline, who it's for, what it is, the button. The proof
 * starts in the next section. Small text uses the site's caption style
 * (Inter bold capitals), never a second font.
 * `size` "large" is for a short headline that can be set huge; "medium" for
 * a longer one that must fit a phone.
 */
export function HeroSection({ content, quote, quoteOnPhone = false }: HeroSectionProps) {
  const large = content.size === "large";
  const [line1, line2] = large ? [content.headline, ""] : splitHeadline(content.headline);
  return (
    <section className="bg-bleu-nuit text-white overflow-hidden" aria-label="Hero">
      <div
        className={`max-w-[64rem] mx-auto px-6 flex flex-col items-center text-center pt-[7.5rem] pb-14 ${
          large ? "lg:pt-[10rem] lg:pb-16" : "lg:pt-[11rem] lg:pb-16"
        }`}
      >
        {content.eyebrow && (
          <p className="mb-6 lg:mb-8 max-w-[22rem] lg:max-w-none text-xs lg:text-[13px] font-bold uppercase tracking-[-0.02em] text-white/60 text-balance">
            {content.eyebrow}
          </p>
        )}
        <h1
          className={`font-black tracking-[-0.04em] leading-none ${
            large ? "text-[11.5vw] lg:text-[clamp(5.5rem,7.8vw,7rem)]" : "text-[11vw] lg:text-[clamp(4rem,5.3vw,4.75rem)]"
          }`}
        >
          <span className="block lg:whitespace-nowrap">
            {line1}
            {line2 && (
              <>
                <br className="lg:hidden" />
                <span className="hidden lg:inline"> </span>
                {line2}
              </>
            )}
          </span>
          {large ? (
            <TiltedLabel className={BAND} widthClassName="mx-auto w-fit mt-[0.2em] whitespace-nowrap">
              {content.highlightedText}
            </TiltedLabel>
          ) : (
            <>
              {/* Phone: the band breaks into two stacked bands, so the
                  headline can be set bigger than the section titles below. */}
              <span className="block lg:hidden">
                {halves(content.highlightedText).map((part) => (
                  <span key={part} className="block mt-[0.12em]">
                    <TiltedLabel className={BAND} widthClassName="w-fit whitespace-nowrap">
                      {part}
                    </TiltedLabel>
                  </span>
                ))}
              </span>
              <span className="hidden lg:block mt-[0.2em]">
                <TiltedLabel className={BAND} widthClassName="w-fit whitespace-nowrap">
                  {content.highlightedText}
                </TiltedLabel>
              </span>
            </>
          )}
        </h1>

        <div className={`${large ? "mt-7 lg:mt-10" : "mt-6 lg:mt-9"} max-w-[36rem] text-[17px] lg:text-[20px] text-pretty`}>
          {content.lead && (
            <p className="font-bold text-white leading-[25px] lg:leading-[30px]">{content.lead}</p>
          )}
          <p className={`${content.lead ? "mt-2 lg:mt-1.5 text-white/75" : "text-white/80"} leading-[26px] lg:leading-[31px]`}>
            {content.underlined ? (
              <>
                {/* The last two words travel with the underlined phrase, so it
                    never sits alone on the last line of a phone. */}
                {head(content.subheadline)}{" "}
                <span className="whitespace-nowrap">
                  {tail(content.subheadline)}{" "}
                  <HandUnderline className="text-white">
                    <span className="text-white">{content.underlined}</span>
                  </HandUnderline>
                </span>
              </>
            ) : (
              content.subheadline
            )}
          </p>
        </div>

        <div className="mt-7 lg:mt-10 flex flex-col items-center">
          <CTAButton variant="light" cal>
            {content.ctaText}
          </CTAButton>
          <p className="mt-3 text-xs lg:text-[13px] font-bold uppercase tracking-[-0.02em] text-white/60">
            {content.ctaNote}
          </p>
        </div>

        {quote && (
          <figure className={`${large || quoteOnPhone ? "flex" : "hidden lg:flex"} mt-9 lg:mt-10 flex-col items-center`}>
            <span aria-hidden className="block w-10 h-px bg-white/25" />
            <blockquote className="mt-7 lg:mt-8 max-w-[34rem] font-bold text-[19px] leading-[27px] lg:text-[22px] lg:leading-[31px] text-white text-balance">
              &ldquo;{quote.text}&rdquo;
            </blockquote>
            <figcaption className="mt-3 text-xs lg:text-[13px] font-bold uppercase tracking-[-0.02em] text-white/60">
              {quote.caption}
            </figcaption>
            <details className="group mt-2 flex flex-col items-center">
              <summary className="cursor-pointer list-none text-xs lg:text-[13px] font-bold uppercase tracking-[-0.02em] text-white/80 hover:text-white [&::-webkit-details-marker]:hidden">
                <span className="underline underline-offset-4 decoration-white/40">Read his full message</span>{" "}
                <span aria-hidden className="inline-block transition-transform group-open:rotate-90">→</span>
              </summary>
              <div className="mt-6 mx-auto max-w-[22rem] border-2 border-white">
                <Image src={quote.image} alt={quote.alt} width={973} height={658} sizes="(max-width: 480px) 100vw, 440px" className="block w-full h-auto" />
              </div>
            </details>
          </figure>
        )}
      </div>
    </section>
  );
}

const BAND = "bg-gray-50 text-bleu-nuit !px-[0.22em] pt-[0.05em] pb-[0.02em] leading-[0.95]";

/** "And keep it this time." → ["And keep it", "this time."]: the split with the most even halves. */
function halves(text: string): string[] {
  const w = text.split(" ");
  let best = 1;
  for (let i = 1; i < w.length; i++) {
    const d = (a: number) => Math.abs(w.slice(0, a).join(" ").length - w.slice(a).join(" ").length);
    if (d(i) < d(best)) best = i;
  }
  return [w.slice(0, best).join(" "), w.slice(best).join(" ")];
}

/** "Get your athlete body back." → ["Get your athlete", "body back."] (forced break on phones). */
function splitHeadline(text: string): [string, string] {
  const i = text.lastIndexOf(" body ");
  return i === -1 ? [text, ""] : [text.slice(0, i), text.slice(i + 1)];
}

/** All but the last two words, and the last two words, of a sentence. */
function head(text: string) {
  return text.split(" ").slice(0, -2).join(" ");
}
function tail(text: string) {
  return text.split(" ").slice(-2).join(" ");
}
