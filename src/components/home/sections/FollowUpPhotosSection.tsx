import { PhotoCard } from "@/components/home/PhotoCard";
import { SectionBadge } from "@/components/ui/SectionBadge";
import type { FollowUpPhotosSectionProps } from "@/components/home/types";

/**
 * "The results": the fastest proof, straight after the hero.
 * Phone: the three photos one under the other, like every other group on
 * the page (Bart, 2 Dec: no sideways slider for three). Tablet and desktop:
 * three side by side. The weeks are printed on each photo; who he is sits
 * under it.
 */
export function FollowUpPhotosSection({ content }: FollowUpPhotosSectionProps) {
  return (
    <section id="results" className="bg-bleu-fumee text-bleu-nuit border-t-2 border-bleu-nuit" aria-labelledby="photos-title">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:px-12 lg:py-28">
        <div className="max-w-[720px]">
          <SectionBadge>{content.label}</SectionBadge>
          <h2 id="photos-title" className="heading-section">
            {content.title}
          </h2>
          <p className="mt-6 text-body text-bleu-nuit/75">{content.intro}</p>
        </div>

        <ul className="mt-10 lg:mt-14 grid gap-10 sm:grid-cols-3 sm:gap-6 lg:gap-8" aria-label="Before-and-after photos">
          {content.photos.map((photo) => (
            <li key={photo.src}>
              <PhotoCard photo={photo} sizes="(max-width: 640px) 90vw, 400px" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
