import { BODY } from "./style";

/** A quote with the blue mark, on /brief (Bart's issues) and /book (clients). */
export function Quote({ text, children }: { text: string; children?: React.ReactNode }) {
    return (
        <figure className="flex gap-3 md:gap-4 py-6 last:pb-0">
            <span aria-hidden="true" className="h-6 shrink-0 text-[48px] leading-[0.9] font-black text-bleu-accent select-none">&ldquo;</span>
            <div>
                <blockquote className={`${BODY} italic font-medium !text-bleu-nuit`}>{text}</blockquote>
                {children}
            </div>
        </figure>
    );
}
