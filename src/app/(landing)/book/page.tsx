import { TimePicker } from "@/components/home/TimePicker";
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
 * The Restart Audit booking page: /brief's header, then the open times
 * (TimePicker) and Cal.com's own form. Bookings land in the same Cal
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
                    <span className="inline-block -rotate-1 whitespace-nowrap bg-bleu-accent text-white font-mono text-xs uppercase tracking-normal px-3 py-1 shadow-[2px_2px_0_0_var(--bleu-nuit)]">Restart Audit</span>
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
                <div className="max-w-[880px] mx-auto">
                    <h1 className="text-[2.125rem] md:text-[2.875rem] lg:text-[3.25rem] font-black tracking-[-0.04em] leading-[1.04]">
                        <span className="block">You&apos;ve been in <br className="md:hidden" />shape before.</span>{" "}
                        <span className="block text-bleu-accent">Let&apos;s find out <br className="md:hidden" />why it didn&apos;t last.</span>
                    </h1>

                    <p className="mt-4 max-w-[800px] text-[1.0625rem] md:text-lg leading-[1.5] text-pretty text-bleu-nuit/80">
                        Tell me what you&apos;ve tried and where it fell apart. I&apos;ll tell you why I think it keeps happening, what I&apos;d change first and whether I&apos;m the right coach for you.
                    </p>
                    <p className="mt-3 font-bold">30-minute video call with Bart</p>

                    <div id="book-call" className="mt-6 lg:mt-7 border-2 border-bleu-nuit bg-white shadow-brutal-md">
                        <TimePicker forwardUtm />
                    </div>

                    <div className="mt-10 space-y-7 lg:mt-12 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-x-12">
                        {QUOTES.map((quote) => (
                            <figure key={quote.name}>
                                <blockquote className="leading-[1.5] text-pretty italic">&ldquo;{quote.text}&rdquo;</blockquote>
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
