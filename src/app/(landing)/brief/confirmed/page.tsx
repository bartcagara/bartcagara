import { LandingFrame } from "@/components/landing/LandingFrame";
import { BEFORE_BOX, BODY, HEADING, LABEL, HEADLINE } from "@/components/landing/style";
import { TimePicker } from "@/components/home/TimePicker";
import type { Metadata } from "next";

const LINKEDIN_URL = "https://www.linkedin.com/in/bartcagara/";

export const metadata: Metadata = {
    title: "Got it, thanks | Founder's Fitness Brief",
    robots: {
        index: false,
        follow: false
    }
};

/**
 * Where the Confirm button in welcome email #1 lands. Not the opt-in's own
 * success state (that stays in OptinForm). Copy is Bart's, word for word.
 */
export default function BriefConfirmedPage() {
    return (
        <LandingFrame label="Founder's Fitness Brief">
            <h1 className={HEADLINE}>
                Got it, thanks.
            </h1>

            <section className="mt-8 md:mt-10" aria-labelledby="whats-next">
                <h2 id="whats-next" className={LABEL}>
                    Here&apos;s what&apos;s next:
                </h2>
                <ul className={`mt-4 space-y-3 ${BODY}`}>
                    <li className="flex gap-3">
                        <span aria-hidden="true" className="mt-[0.6em] shrink-0 w-2 h-2 bg-bleu-accent" />
                        <span>Founder&apos;s Fitness Brief lands in your inbox every Thursday.</span>
                    </li>
                    <li className="flex gap-3">
                        <span aria-hidden="true" className="mt-[0.6em] shrink-0 w-2 h-2 bg-bleu-accent" />
                        <span>
                            I post on{" "}
                            <a
                                href={LINKEDIN_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-bold text-bleu-nuit underline decoration-2 decoration-bleu-accent underline-offset-4 hover:text-bleu-accent"
                            >
                                LinkedIn
                            </a>{" "}
                            a few times a week.
                        </span>
                    </li>
                </ul>
            </section>

            <section className="mt-10 pt-8 border-t-2 border-bleu-nuit" aria-labelledby="hands-on-help">
                <h2 id="hands-on-help" className={HEADING}>
                    Looking for more{" "}
                    <span className="text-bleu-accent">hands-on help?</span>
                </h2>
                <div className={`mt-6 space-y-5 ${BODY}`}>
                    <p>
                        <strong className="font-bold text-bleu-nuit">I coach founders who played sports and whose body no longer matches the man they are.</strong>
                    </p>
                    <p>
                        It&apos;s six months, one-to-one. Training that fits your schedule. Food that fits how you already eat, restaurants and travel included. Built to keep working after we&apos;re done.
                    </p>
                    <p>
                        If you&apos;ve started over more times than you can count, and the business eats every plan you try, this is for you.
                    </p>
                    <p>
                        Book your Restart Audit below. In 30 minutes we&apos;ll see where it keeps breaking and whether we&apos;re a good fit.
                    </p>
                </div>
            </section>

            <div id="book-call" className={`${BEFORE_BOX} border-2 border-bleu-nuit bg-white shadow-brutal-md`}>
                <TimePicker forwardUtm />
            </div>
        </LandingFrame>
    );
}
