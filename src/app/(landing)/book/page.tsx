import { LandingFrame } from "@/components/landing/LandingFrame";
import { Quote } from "@/components/landing/Quote";
import { AFTER_TITLE, BEFORE_BOX, BODY, HEADLINE, keepEnd } from "@/components/landing/style";
import { TimePicker } from "@/components/home/TimePicker";
import type { Metadata } from "next";
import Image from "next/image";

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
 * event (discovery-call), which the pre-call emails read as "he booked himself"; CalBookingTracker
 * in the landing layout fires `call_booked`, and the page's utm_* parameters
 * go to Cal with the booking.
 */
export default function BookPage() {
    return (
        <LandingFrame
            label="Restart Audit"
            legal={{ href: "https://getstack.to/health-data.html", text: "Consumer Health Data Privacy Policy" }}
        >
            <h1 className={HEADLINE}>
                <span className="block">You&apos;ve been in <br className="md:hidden" />shape before.</span>{" "}
                <span className="block text-bleu-accent">Let&apos;s find out <br className="md:hidden" />why it didn&apos;t last.</span>
            </h1>

            <p className={`${AFTER_TITLE} ${BODY}`}>
                {keepEnd("Tell me what you've tried and where it fell apart. I'll tell you why I think it keeps happening, what I'd change first and whether I'm the right coach for you.")}
                <strong className="block mt-2 font-bold text-bleu-nuit">30-minute video call with Bart</strong>
            </p>

            <div id="book-call" className={`${BEFORE_BOX} border-2 border-bleu-nuit bg-white shadow-brutal-md`}>
                <TimePicker forwardUtm />
            </div>

            <div className="mt-10 border-t border-bleu-nuit/15 divide-y divide-bleu-nuit/15">
                {QUOTES.map((quote) => (
                    <Quote key={quote.name} text={quote.text}>
                        <figcaption className="mt-4 flex items-center gap-3 text-sm">
                            <Image src={quote.avatar} alt="" width={84} height={84} className="h-9 w-9 rounded-full object-cover" />
                            <span>
                                <span className="block font-bold">{quote.name}</span>
                                <span className="block text-bleu-nuit/60">{quote.role}</span>
                            </span>
                        </figcaption>
                    </Quote>
                ))}
            </div>
        </LandingFrame>
    );
}
