import { OptinForm } from "@/components/newsletter/OptinForm";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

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


/**
 * The newsletter signup page (/briefing-optin redirects here). It picks up
 * where the LinkedIn post that sent the reader here left off: same promise,
 * same warning. Three lines from Bart's issues sit where the reader DM was (Bart, 15 Dec). The copy is Bart's.
 */
export default function BriefPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <div className="min-h-screen flex flex-col bg-gray-50 text-bleu-nuit">
                <header className="px-6 md:px-12">
                    <div className="max-w-6xl mx-auto h-[72px] md:h-24 [@media(max-height:500px)]:h-16 flex items-center justify-between border-b-2 border-bleu-nuit">
                        {/* SectionBadge's label with a 2px shadow instead of 4px */}
                        <span className="inline-block -rotate-1 whitespace-nowrap bg-bleu-accent text-white font-mono text-xs uppercase tracking-normal px-3 py-1 shadow-[2px_2px_0_0_var(--bleu-nuit)]">Founder&apos;s Fitness Brief</span>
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
                                className="w-10 h-10 rounded-full object-cover border-2 border-bleu-nuit"
                            />
                        </span>
                    </div>
                </header>

                <main className="flex-1 flex items-center px-6 md:px-12 pt-10 pb-12 md:py-16 [@media(max-height:500px)]:py-6">
                    <div className="w-full max-w-6xl mx-auto grid lg:grid-cols-[minmax(0,1fr)_400px] gap-16 xl:gap-24 items-center">
                        <div className="max-w-[600px]">
                            <h1 className="text-[clamp(1.75rem,9.4vw,2.375rem)] md:text-[3.5rem] lg:text-[3rem] xl:text-[4rem] [@media(max-height:500px)]:text-[2.25rem] font-black tracking-[-0.04em] leading-[0.98] text-balance">
                                Get in shape{" "}
                                <span className="block text-bleu-accent">one last time.</span>
                            </h1>

                            <p className="mt-4 md:mt-6 text-lg md:text-2xl [@media(max-height:500px)]:mt-3 [@media(max-height:500px)]:text-lg leading-[1.45] text-pretty font-medium text-bleu-nuit/75 max-w-[30em]">
                                <strong className="block mb-1 font-bold text-bleu-nuit">For the founder who is 4 weeks into eating clean and already waiting to fail.</strong>
                                Every Thursday, I show you what I&apos;d look at if we were working together, so you can make better decisions about your own training and nutrition.
                            </p>

                            <div className="mt-10 md:mt-12 [@media(max-height:500px)]:mt-6">
                                <OptinForm
                                    submitLabel="Send me Thursday’s Brief"
                                    layout="joined"
                                    note={
                                        <p className="mt-6 text-sm leading-normal text-pretty text-bleu-nuit/60 max-w-[34em]">
                                            <span className="font-bold uppercase tracking-[-0.02em] text-bleu-nuit">Warning:</span>{" "}
                                            if you&apos;re after basic fitness tips, this ain&apos;t it. This is for men who fall off every time there&apos;s a trip, a merger or a sick kid.
                                        </p>
                                    }
                                />
                            </div>
                        </div>

                        <section aria-labelledby="recent-issues" className="w-full max-w-[400px]">
                            <h2 id="recent-issues" className="mb-6 text-sm font-bold uppercase tracking-[-0.02em] text-bleu-nuit/70">
                                From recent issues
                            </h2>
                            <div className="divide-y divide-bleu-nuit/15">
                                <figure className="pb-6">
                                    <span aria-hidden="true" className="block h-6 text-[48px] leading-[0.9] font-black text-bleu-accent select-none">&ldquo;</span>
                                    <blockquote className="mt-1 text-lg md:text-[18px] leading-[1.5] text-pretty italic font-medium text-bleu-nuit">Saving calories for the weekend is some of the worst dieting advice you can follow. Eating more during the week can help you sleep better, train better and make better decisions when the weekend comes.</blockquote>
                                </figure>
                                <figure className="py-6">
                                    <span aria-hidden="true" className="block h-6 text-[48px] leading-[0.9] font-black text-bleu-accent select-none">&ldquo;</span>
                                    <blockquote className="mt-1 text-lg md:text-[18px] leading-[1.5] text-pretty italic font-medium text-bleu-nuit">One of the first things I&apos;d ask you about your training program is what you&apos;re planning to stop doing once you&apos;re happy with how you look. I&apos;d be curious how much of it we could get rid of today.</blockquote>
                                </figure>
                                <figure className="pt-6">
                                    <span aria-hidden="true" className="block h-6 text-[48px] leading-[0.9] font-black text-bleu-accent select-none">&ldquo;</span>
                                    <blockquote className="mt-1 text-lg md:text-[18px] leading-[1.5] text-pretty italic font-medium text-bleu-nuit">Give yourself twice as long to get in shape and you can eat out more, enjoy your training and learn how to keep the result. Rush it, and all you learn is how to lose weight in a way you cannot maintain.</blockquote>
                                </figure>
                            </div>
                        </section>
                    </div>
                </main>

                {/* The legal links sit out of the signup's way: one quiet line at the foot (Bart, 2026-11-08). */}
                <footer className="px-6 md:px-12">
                    <div className="max-w-6xl mx-auto py-6 flex items-center justify-between gap-6 border-t border-bleu-nuit/10 text-xs text-bleu-nuit/50">
                        <span>&copy; {new Date().getFullYear()} Dad with Style OÜ</span>
                        <nav aria-label="Legal" className="flex items-center gap-5">
                            <Link href="/privacy" className="hover:text-bleu-nuit transition-colors">Privacy</Link>
                            <Link href="/terms" className="hover:text-bleu-nuit transition-colors">Terms</Link>
                        </nav>
                    </div>
                </footer>
            </div>
        </>
    );
}
