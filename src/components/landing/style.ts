/**
 * The one set of sizes for /book, /quiz and /brief, and the pages that follow
 * them (Bart, 19 Dec: the three "don't follow the same rules"). LandingFrame
 * holds the width and the space around; change a size here, never on one page.
 */

/** The page's headline. /book's longer line has to fit the 640px column at this size. */
export const HEADLINE =
  "text-[clamp(2rem,9.5vw,2.75rem)] md:text-[2.75rem] font-black tracking-[-0.04em] leading-[0.98]";

/** A headline further down, or one long question. */
export const HEADING =
  "text-[clamp(1.625rem,7.5vw,2.25rem)] md:text-4xl font-black tracking-[-0.04em] leading-[1.05]";

/** A headline on or under something bigger; TimePicker's "Choose a time" is this size. */
export const SUBHEADING = "text-2xl md:text-[1.75rem] font-black tracking-[-0.04em] leading-[1.1]";

/** Running text. The bold opening lines are this size too. */
export const BODY = "text-[1.0625rem] md:text-lg leading-normal text-pretty text-bleu-nuit/75";

/** Small capitals over a part of the page. */
export const LABEL = "text-sm font-bold uppercase tracking-[-0.02em] text-bleu-nuit/70";

/** Small print under a form. */
export const NOTE = "text-sm leading-normal text-pretty text-bleu-nuit/60";

/** From the headline to the text under it. */
export const AFTER_TITLE = "mt-5 md:mt-6";

/** From the text to the box, form or button under it. */
export const BEFORE_BOX = "mt-6 md:mt-7";

/** Holds the last four words together, so an intro never ends on a stray word or two. */
export const keepEnd = (text: string) => text.replace(/(?: \S+){3}$/, (end) => end.replaceAll(" ", "\u00a0"));
