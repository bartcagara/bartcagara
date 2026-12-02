import Image from "next/image";

/**
 * A before-and-after photo with who he is under it (Bart, 2 Dec, from
 * Martin's workshop: first name, age where known, role; never the company,
 * most clients keep it private). The weeks are printed on the photo itself.
 */
export function PhotoCard({
  photo,
  sizes,
}: {
  photo: { src: string; alt: string; name?: string; role?: string };
  sizes: string;
}) {
  return (
    <figure>
      <div className="border-2 border-bleu-nuit shadow-brutal-md bg-white">
        <Image src={photo.src} alt={photo.alt} width={940} height={788} sizes={sizes} className="block w-full h-auto" />
      </div>
      {photo.name && (
        <figcaption className="mt-3 text-sm leading-snug">
          <span className="font-black tracking-[-0.02em] text-bleu-nuit">{photo.name}</span>
          {photo.role && <span className="text-bleu-nuit/70"> · {photo.role}</span>}
        </figcaption>
      )}
    </figure>
  );
}
