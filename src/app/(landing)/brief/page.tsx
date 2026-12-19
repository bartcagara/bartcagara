import { LandingFrame } from "@/components/landing/LandingFrame";
import { Quote } from "@/components/landing/Quote";
import { AFTER_TITLE, BEFORE_BOX, BODY, LABEL, NOTE, HEADLINE, keepEnd } from "@/components/landing/style";
import { OptinForm } from "@/components/newsletter/OptinForm";
import type { Metadata } from "next";

const TITLE = "Get in shape one last time | Founder's Fitness Brief";
const DESCRIPTION =
    "For the founder who is 4 weeks into eating clean and already waiting to fail. Every Thursday, I show you what I'd look at if we were working together, so you can make better decisions about your own training and nutrition.";


export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    authors: [{ name: "Bart Cagara", url: "https://bartcagara.com" }],
    creator: "Bart Cagara",
    publisher: "Bart Cagara",
    alternates: {
        canonical: "/brief"
    },
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://bartcagara.com/brief",
        siteName: "Founder's Fitness Brief",
        title: TITLE,
        description: DESCRIPTION,
        images: [
            {
                url: "/images/og-brief-4.jpg",
                width: 1200,
                height: 630,
                alt: "Founder's Fitness Brief: Get in shape one last time. For the founder who is 4 weeks into eating clean and already waiting to fail."
            }
        ]
    },
    twitter: {
        card: "summary_large_image",
        title: TITLE,
        description: DESCRIPTION,
        images: ["/images/og-brief-4.jpg"],
        creator: "@bartcagara",
        site: "@bartcagara"
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1
        }
    }
};

// "Periodical" is the schema.org type for serial publications like newsletters
// ("NewsletterService" is not part of the schema.org vocabulary)
const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Periodical",
    "name": "Founder's Fitness Brief",
    "description": DESCRIPTION,
    "url": "https://bartcagara.com/brief",
    "inLanguage": "en",
    "publisher": {
        "@type": "Person",
        "name": "Bart Cagara",
        "url": "https://bartcagara.com"
    },
    "audience": {
        "@type": "Audience",
        "audienceType": "Former-athlete founders and entrepreneurs"
    }
};

/* Word for word from recent issues of the Brief. */
const EXCERPTS = [
    "Saving calories for the weekend is some of the worst dieting advice you can follow. Eating more during the week can help you sleep better, train better and make better decisions when the weekend comes.",
    "One of the first things I'd ask you about your training program is what you're planning to stop doing once you're happy with how you look. I'd be curious how much of it we could get rid of today.",
    "Give yourself twice as long to get in shape and you can eat out more, enjoy your training and learn how to keep the result. Rush it, and all you learn is how to lose weight in a way you cannot maintain.",
];


/**
 * The newsletter signup page (/briefing-optin redirects here). It picks up
 * where the LinkedIn post that sent the reader here left off: same promise,
 * same warning. Three lines from Bart's issues sit under the signup. The copy is Bart's.
 */
export default function BriefPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <LandingFrame label="Founder's Fitness Brief">
                {/* Two lines on phones, one from md up. */}
                <h1 className={HEADLINE}>
                    Get in shape{" "}
                    <span className="block md:inline text-bleu-accent">one last time.</span>
                </h1>

                <p className={`${AFTER_TITLE} ${BODY}`}>
                    <strong className="block mb-2 font-bold text-bleu-nuit">{keepEnd("For the founder who is 4 weeks into eating clean and already waiting to fail.")}</strong>
                    {keepEnd("Every Thursday, I show you what I'd look at if we were working together, so you can make better decisions about your own training and nutrition.")}
                </p>

                <div className={BEFORE_BOX}>
                    <OptinForm
                        submitLabel="Send me Thursday’s Brief"
                        layout="joined"
                        compact
                        note={
                            <p className={`mt-4 ${NOTE}`}>
                                <span className="font-bold uppercase tracking-[-0.02em] text-bleu-nuit">Warning:</span>{" "}
                                if you&apos;re after basic fitness tips, this ain&apos;t it. This is for men who fall off every time there&apos;s a trip, a merger or a sick kid.
                            </p>
                        }
                    />
                </div>

                <section aria-labelledby="recent-issues" className="mt-10 pt-[26px] border-t border-bleu-nuit/15">
                    <h2 id="recent-issues" className={LABEL}>From recent issues</h2>
                    <div className="divide-y divide-bleu-nuit/15">
                        {EXCERPTS.map((excerpt) => (
                            <Quote key={excerpt} text={excerpt} />
                        ))}
                    </div>
                </section>
            </LandingFrame>
        </>
    );
}
