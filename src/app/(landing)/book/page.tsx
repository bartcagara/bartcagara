import { CalendarEmbed } from "@/components/home/CalendarEmbed";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const TITLE = "Book your Restart Audit | Bart Cagara";
const SHARE_TITLE = "30 minutes, you and me. | Bart Cagara";
const DESCRIPTION =
    "30 minutes with me. Tell me the whole story, and I'll give you my honest read on what it takes to make this your last restart.";

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    authors: [{ name: "Bart Cagara", url: "https://bartcagara.com" }],
    creator: "Bart Cagara",
    publisher: "Bart Cagara",
    alternates: {
        canonical: "/book"
    },
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://bartcagara.com/book",
        siteName: "Bart Cagara",
        title: SHARE_TITLE,
        description: DESCRIPTION,
        images: [
            {
                url: "/images/og-book-3.jpg",
                width: 1200,
                height: 630,
                alt: "Restart Audit: 30 minutes, you and me. Tell me the whole story, and I'll give you my honest read on what it takes to make this your last restart."
            }
        ]
    },
    twitter: {
        card: "summary_large_image",
        title: SHARE_TITLE,
        description: DESCRIPTION,
        images: ["/images/og-book-3.jpg"],
        creator: "@bartcagara",
        site: "@bartcagara"
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1
        }
    }
};

const OUTCOMES = [
    "why I think it keeps happening",
    "what I'd change first",
    "whether I'm the right coach for you"
];

/* Word for word from their LinkedIn reviews (src/data/testimonials.ts), cut with an ellipsis. */
const QUOTES = [
    {
        text: "I also tried more programs and 30-day or 90-day challenges than I can count. … None of it worked. … It has been 2 months since the 6 month coaching with Bart ended and I haven't missed a beat.",
        name: "Drew White",
        role: "CEO at Upside Down Wealth",
        avatar: "/images/testimonials/avatars/drew-white.webp"
    },
    {
        text: "If you're tired of having good weeks and going off the rails on the weekend, only to start all over again. … Contact Bart.",
        name: "MJ Hurley",
        role: "Co-Founder at SUBMITTALIQ",
        avatar: "/images/testimonials/avatars/mj-hurley.webp"
    }
];

/**
 * The Restart Audit booking page: /brief's header, then the Cal.com booker
 * inline. Bookings land in the same Cal
 * event (discovery-call), so Zapier's tagging is unchanged; CalBookingTracker
 * in the landing layout fires `call_booked`, and the page's utm_* parameters
 * go to Cal with the booking.
 */
export default function BookPage() {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50 text-bleu-nuit">
            <header className="px-6 md:px-12">
                <div className="max-w-6xl mx-auto h-[72px] md:h-24 [@media(max-height:500px)]:h-16 flex items-center justify-between border-b-2 border-bleu-nuit">
                    {/* SectionBadge's label with a 2px shadow instead of 4px, as on /brief */}
                    <span className="inline-block whitespace-nowrap bg-bleu-accent text-white font-mono text-xs uppercase tracking-normal px-3 py-1 shadow-[2px_2px_0_0_var(--bleu-nuit)]">Restart Audit</span>
                    <span className="flex items-center gap-3 text-sm font-bold uppercase tracking-[-0.02em]">
                        <span className="hidden sm:flex flex-col items-end gap-1">
                            Bart Cagara
                            <span className="text-xs font-medium normal-case tracking-normal text-bleu-nuit/60">Fitness Coach to Founders</span>
                        </span>
                        <Image
                            src="/images/bart-headshot.jpg"
                            alt="Bart Cagara"
                            width={224}
                            height={224}
                            priority
                            className="w-14 h-14 rounded-full object-cover border-2 border-bleu-nuit"
                        />
                    </span>
                </div>
            </header>

            <div className="flex-1 px-6 md:px-12 pt-8 pb-20 lg:pt-12 md:pb-24">
                <div className="max-w-6xl mx-auto grid gap-x-12 xl:gap-x-16 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)] lg:items-start">
                    <div>
                        <h1 className="text-[2rem] md:text-[2.5rem] lg:text-[2.75rem] font-black tracking-[-0.04em] leading-[1.02] text-balance">
                            You&apos;ve been in shape before.{" "}
                            <span className="text-bleu-accent">Let&apos;s find out why it didn&apos;t last.</span>
                        </h1>

                        <p className="mt-4 text-lg leading-[1.45] font-medium text-pretty text-bleu-nuit/75">
                            Tell me what you&apos;ve tried and where it fell apart.
                        </p>

                        <p className="mt-5 font-bold">In 30 minutes, I&apos;ll tell you:</p>
                        <ul className="mt-2 space-y-1.5 leading-[1.45] text-bleu-nuit/80">
                            {OUTCOMES.map((outcome) => (
                                <li key={outcome} className="flex gap-3">
                                    <span aria-hidden="true" className="mt-[0.5em] h-2 w-2 shrink-0 bg-bleu-accent" />
                                    <span>{outcome}</span>
                                </li>
                            ))}
                        </ul>

                        <p className="mt-5 text-pretty leading-[1.45]">
                            <strong>The call is free.</strong> If we work together, coaching starts at $290 a week.
                        </p>
                    </div>

                    <div id="book-call" className="mt-8 lg:mt-0 lg:row-span-2 min-w-0">
                        <CalendarEmbed forwardUtm hideDetails />
                    </div>

                    <div className="mt-10 space-y-7 lg:mt-9 lg:border-t lg:border-bleu-nuit/15 lg:pt-8">
                        {QUOTES.map((quote) => (
                            <figure key={quote.name}>
                                <blockquote className="leading-[1.5] text-pretty">&ldquo;{quote.text}&rdquo;</blockquote>
                                <figcaption className="mt-3 flex items-center gap-3 text-sm">
                                    <Image src={quote.avatar} alt="" width={84} height={84} className="h-9 w-9 rounded-full object-cover" />
                                    <span>
                                        <span className="block font-bold">{quote.name}</span>
                                        <span className="block text-bleu-nuit/60">{quote.role}</span>
                                    </span>
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                </div>

                <p className="mt-12 text-center text-xs text-bleu-nuit/60">
                    <Link href="/privacy" className="underline underline-offset-2 hover:text-bleu-accent transition-colors">
                        Privacy notice
                    </Link>
                    <span aria-hidden="true" className="mx-2">·</span>
                    <a href="https://getstack.to/health-data.html" className="underline underline-offset-2 hover:text-bleu-accent transition-colors">
                        Consumer Health Data Privacy Policy
                    </a>
                </p>
            </div>
        </div>
    );
}
