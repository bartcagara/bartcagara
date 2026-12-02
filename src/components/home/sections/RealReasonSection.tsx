"use client";

import { useState } from "react";
import Image from "next/image";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { SectionCTA } from "@/components/home/SectionCTA";
import type { RealReasonSectionProps } from "@/components/home/types";

/**
 * "The real reason": a pattern interrupt. Forget the weight; why is he really
 * doing this? Real client messages answer, each captioned with the reason.
 * `crop` shows only the top of a tall screenshot (in the image's own pixels).
 * Phone: the first three, the other three behind "See more" (Fable, 2 Dec:
 * six full messages ran three screens). Desktop: all six, two rows of three.
 * The booking button follows the closing line.
 */
type ReasonItem = RealReasonSectionProps["content"]["reasons"][number];

function Reason({ reason }: { reason: ReasonItem }) {
  return (
    <li>
      <p className="mb-4 text-sm font-bold uppercase tracking-[-0.02em] text-bleu-nuit/70">{reason.caption}</p>
      <div
        className="w-full max-w-[720px] lg:max-w-[360px] border-2 border-bleu-nuit shadow-brutal-md bg-[#0b141a] overflow-hidden"
        style={reason.crop ? { aspectRatio: `${reason.width} / ${reason.crop}` } : undefined}
      >
        <Image
          src={reason.image}
          alt={reason.alt}
          width={reason.width}
          height={reason.height}
          sizes="360px"
          className={reason.crop ? "block w-full h-full object-cover object-top" : "block w-full h-auto"}
        />
      </div>
    </li>
  );
}

export function RealReasonSection({ content }: RealReasonSectionProps) {
  const [open, setOpen] = useState(false);
  return (
    <section id="real-reason" className="bg-bleu-fumee text-bleu-nuit border-t-2 border-bleu-nuit" aria-labelledby="real-reason-title">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:px-12 lg:py-28">
        <div className="max-w-[720px]">
          <SectionBadge>{content.label}</SectionBadge>
          <h2 id="real-reason-title" className="heading-section">
            {content.title}
          </h2>
          <p className="mt-6 text-statement">{content.question}</p>
        </div>

        <ul className="mt-12 lg:mt-16 grid gap-12 lg:grid-cols-3 lg:gap-10 lg:items-start" aria-label="Why clients did it, in their own messages">
          {content.reasons.slice(0, 3).map((reason) => (
            <Reason key={reason.image} reason={reason} />
          ))}
        </ul>
        <ul id="more-reasons" className={`mt-12 gap-12 lg:grid lg:grid-cols-3 lg:gap-10 lg:items-start ${open ? "grid" : "hidden"}`} aria-label="More reasons, in their own messages">
          {content.reasons.slice(3).map((reason) => (
            <Reason key={reason.image} reason={reason} />
          ))}
        </ul>
        {!open && (
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-controls="more-reasons"
            aria-expanded={open}
            className="lg:hidden mt-10 inline-flex items-center justify-center h-12 px-6 border-2 border-bleu-nuit bg-white text-bleu-nuit font-black uppercase tracking-tight text-sm shadow-[3px_3px_0_0_var(--bleu-accent)] hover:bg-bleu-fumee transition-colors"
          >
            See more
          </button>
        )}

        <p className="mt-12 lg:mt-16 max-w-[720px] text-statement">
          {content.closing}
        </p>
        <SectionCTA />
      </div>
    </section>
  );
}
