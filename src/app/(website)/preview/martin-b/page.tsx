import type { Metadata } from "next";
import { HeroSection, FollowUpPhotosSection } from "@/components/home/sections";
import { HOMEPAGE_CONTENT, HERO_MARTIN } from "@/data/homepage-content";

// Hidden preview for Bart's phone (4 Dec): Martin's hero, version B
// (client quote kept on phones). Not linked, not indexed. Goes to _to_delete once Bart picks.
export const metadata: Metadata = { title: "Preview B", robots: { index: false, follow: false } };

export default function Preview() {
  return (
    <div className="min-h-screen bg-gray-50 text-bleu-nuit font-sans">
      <HeroSection content={HERO_MARTIN} quote={HOMEPAGE_CONTENT.heroQuote} quoteOnPhone={true} />
      <FollowUpPhotosSection content={HOMEPAGE_CONTENT.followUp} />
    </div>
  );
}
