"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { YouTubeLite } from "@/components/home/YouTubeLite";
import { TestimonialWallCard } from "@/components/home/TestimonialsMarquee";
import { PhotoCard } from "@/components/home/PhotoCard";
import { CLIENT_INTERVIEWS } from "@/components/home/assets";
import { TESTIMONIALS } from "@/data/testimonials";
import type { ProofSectionProps } from "@/components/home/types";

type Captions = ProofSectionProps["content"]["captions"];

/**
 * One kind of proof: a caption, the first few items, and a button that opens
 * the rest. `layout` is "grid" for same-size items (videos, photos) and
 * "columns" for items of different heights (recommendations, messages).
 * `closed(i)` says how item i shows before the button is pressed: "" shown,
 * "hidden" not shown, or a width-specific mix, so each screen size shows a
 * number that fills its rows (Bart, 2 Dec: no lone photo on a phone row).
 * For "columns", `heights` (each item's height per unit of width) lets the
 * opened group fill whichever column is shortest, so the columns end level
 * instead of one hanging far below the others (Bart, 2 Dec).
 */

/**
 * Item indexes per column. The first item of each column keeps its place at
 * the top (the ones you saw before opening); the rest go longest first into
 * whichever column is shortest, so the columns end as level as they can.
 */
function balance(heights: number[], cols: number, keepOrder = false): number[][] {
  const out: number[][] = Array.from({ length: cols }, () => []);
  const sum = new Array(cols).fill(0);
  const gap = 0.07; // the gap between cards, as a share of the column width
  const place = (i: number) => {
    const c = sum.indexOf(Math.min(...sum));
    out[c].push(i);
    sum[c] += heights[i] + gap;
  };
  if (keepOrder) {
    heights.forEach((_, i) => place(i));
    return out;
  }
  heights.slice(0, cols).forEach((_, i) => place(i));
  heights
    .map((h, i) => [h, i] as const)
    .slice(cols)
    .sort((a, b) => b[0] - a[0])
    .forEach(([, i]) => place(i));
  return out;
}
function Group({
  id,
  caption,
  items,
  closed,
  layout,
  captions,
  heights,
  keepOrder = false,
}: {
  id: string;
  caption: string;
  items: ReactNode[];
  closed: (i: number) => string;
  layout: "grid" | "grid4" | "columns";
  captions: Captions;
  heights?: number[];
  /** Fill columns in the given order (no longest-first): for a group whose order is chosen by hand. */
  keepOrder?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const hasMore = items.some((_, i) => closed(i) !== "");
  const listClass =
    layout === "grid4"
      ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      : layout === "grid"
      ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 items-start";
  // Once opened, measure the real cards (height per unit of width) in the
  // layout on screen and place them again from those numbers, so the
  // columns end level whatever the text length. Estimates are the first guess.
  const listRef = useRef<HTMLDivElement>(null);
  const [measured, setMeasured] = useState<number[] | null>(null);
  const h = measured ?? heights ?? items.map(() => 1);
  useLayoutEffect(() => {
    if (!open || layout !== "columns" || !listRef.current) return;
    const measure = () => {
      const visible = [...listRef.current!.children].find((el) => (el as HTMLElement).offsetParent !== null);
      if (!visible) return;
      const next = [...h];
      visible.querySelectorAll<HTMLElement>("[data-item]").forEach((el) => {
        if (el.offsetWidth > 0) next[Number(el.dataset.item)] = el.offsetHeight / el.offsetWidth;
      });
      if (next.some((v, i) => Math.abs(v - h[i]) > 0.02)) setMeasured(next);
    };
    measure();
    const t = window.setTimeout(measure, 600); // images and fonts settle
    return () => window.clearTimeout(t);
  }, [open, layout, h]);
  const columns = (cols: number, show: string) => (
    <div className={`${show} gap-6 items-start`}>
      {balance(h, cols, keepOrder).map((col, c) => (
        <div key={c} className="flex-1 min-w-0 flex flex-col gap-6">
          {col.map((i) => <div key={i} data-item={i} className="min-w-0">{items[i]}</div>)}
        </div>
      ))}
    </div>
  );

  return (
    <div className="mt-14 first:mt-0">
      <p className="text-sm font-bold uppercase tracking-[-0.02em] text-bleu-nuit/70">{caption}</p>
      {open && layout === "columns" ? (
        <div id={id} ref={listRef} className="mt-5">
          {columns(1, "flex sm:hidden")}
          {columns(2, "hidden sm:flex lg:hidden")}
          {columns(3, "hidden lg:flex")}
        </div>
      ) : (
        <div id={id} className={`mt-5 ${listClass}`}>
          {items.map((item, i) => (
            <div key={i} className={`min-w-0 ${open ? "" : closed(i)}`}>{item}</div>
          ))}
        </div>
      )}
      {hasMore && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-controls={id}
          aria-expanded={open}
          className="mt-6 inline-flex items-center justify-center h-12 px-6 border-2 border-bleu-nuit bg-white text-bleu-nuit font-black uppercase tracking-tight text-sm shadow-[3px_3px_0_0_var(--bleu-accent)] hover:bg-bleu-fumee transition-colors"
        >
          {open ? captions.less : captions.more}
        </button>
      )}
    </div>
  );
}

/**
 * The proof, all at once, after the program, in four groups (Bart, 2 Dec):
 * the client videos, the before-and-afters, the LinkedIn recommendations,
 * and their messages last. Each shows a few and opens to all.
 */
export function ProofSection({ content }: ProofSectionProps) {
  const c = content.captions;

  const videos = CLIENT_INTERVIEWS.map((id) => (
    <YouTubeLite key={id} videoId={id} title="Client interview" fluid />
  ));

  const photos = content.photos.map((p) => (
    <PhotoCard key={p.src} photo={p} sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 380px" />
  ));

  const recommendations = TESTIMONIALS.map((t) => <TestimonialWallCard key={t.id} item={t} />);
  // Rough card heights per unit of width, so the opened columns end level:
  // a video is the 284 x 449 portrait; a text card is its header plus up to
  // 12 lines (longer ones are cut off with "Read more").
  const recommendationHeights = TESTIMONIALS.map((t) => {
    if (t.kind === "video") return 449 / 284;
    const lines = Math.min(12, Math.ceil(t.text.length / 50) + (t.text.match(/\n\n/g)?.length ?? 0));
    return (150 + lines * 24) / 380;
  });

  const messages = content.messages.map((m) => (
    <div key={m.image} className="border-2 border-bleu-nuit shadow-brutal-md bg-[#0b141a]">
      <Image src={m.image} alt={m.alt} width={m.width} height={m.height} sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 380px" className="block w-full h-auto" />
    </div>
  ));

  return (
    <section id="proof" className="bg-gray-50 text-bleu-nuit border-t-2 border-bleu-nuit" aria-labelledby="proof-title">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-28">
        <div className="max-w-[720px]">
          <SectionBadge>{content.label}</SectionBadge>
          <h2 id="proof-title" className="heading-section">
            {content.title}
          </h2>
          <p className="mt-6 text-body text-bleu-nuit/75">{content.intro}</p>
        </div>

        <div className="mt-12 lg:mt-16">
          <Group id="proof-videos" caption={c.videos} items={videos} closed={(i) => (i < 4 ? "" : "hidden")} layout="grid4" captions={c} />
          <Group id="proof-photos" caption={c.photos} items={photos} closed={(i) => (i < 3 ? "" : i === 3 ? "lg:hidden" : "hidden")} layout="grid" captions={c} />
          <Group id="proof-linkedin" caption={c.linkedin} items={recommendations} closed={(i) => (i < 3 ? "" : i === 3 ? "hidden sm:block lg:hidden" : "hidden")} layout="columns" captions={c} heights={recommendationHeights} keepOrder />
          <Group id="proof-messages" caption={c.messages} items={messages} closed={(i) => (i < 2 || i === 3 ? "" : i === 2 ? "lg:hidden" : "hidden")} layout="columns" captions={c} heights={content.messages.map((m) => m.height / m.width)} />
        </div>

      </div>
    </section>
  );
}
