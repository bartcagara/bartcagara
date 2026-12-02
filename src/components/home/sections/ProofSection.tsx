"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { YouTubeLite } from "@/components/home/YouTubeLite";
import { TestimonialWallCard } from "@/components/home/TestimonialsMarquee";
import { SectionCTA } from "@/components/home/SectionCTA";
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
 */
function Group({
  id,
  caption,
  items,
  closed,
  layout,
  captions,
}: {
  id: string;
  caption: string;
  items: ReactNode[];
  closed: (i: number) => string;
  layout: "grid" | "grid4" | "columns";
  captions: Captions;
}) {
  const [open, setOpen] = useState(false);
  const hasMore = items.some((_, i) => closed(i) !== "");
  const listClass =
    layout === "grid4"
      ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      : layout === "grid"
      ? "grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      : "columns-1 sm:columns-2 lg:columns-3 gap-6 [&>*]:mb-6 [&>*]:break-inside-avoid";

  return (
    <div className="mt-14 first:mt-0">
      <p className="text-sm font-bold uppercase tracking-[-0.02em] text-bleu-nuit/70">{caption}</p>
      <div id={id} className={`mt-5 ${listClass}`}>
        {items.map((item, i) => (
          <div key={i} className={open ? "" : closed(i)}>{item}</div>
        ))}
      </div>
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
    <div key={p.src} className="border-2 border-bleu-nuit shadow-brutal-md bg-white">
      <Image src={p.src} alt={p.alt} width={940} height={788} sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 380px" className="block w-full h-auto" />
    </div>
  ));

  const recommendations = TESTIMONIALS.map((t) => <TestimonialWallCard key={t.id} item={t} />);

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
          <Group id="proof-linkedin" caption={c.linkedin} items={recommendations} closed={(i) => (i < 3 ? "" : i === 3 ? "hidden sm:block lg:hidden" : "hidden")} layout="columns" captions={c} />
          <Group id="proof-messages" caption={c.messages} items={messages} closed={(i) => (i < 2 || i === 3 ? "" : i === 2 ? "lg:hidden" : "hidden")} layout="columns" captions={c} />
        </div>

        <SectionCTA />
      </div>
    </section>
  );
}
