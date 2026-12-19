import { LandingFrame } from "@/components/landing/LandingFrame";
import { AFTER_TITLE, BODY, HEADLINE } from "@/components/landing/style";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Got it | Founder's Fitness Brief",
    robots: {
        index: false,
        follow: false
    }
};

/**
 * Where the "Not interested in this right now?" line at the bottom of a sales
 * sequence email lands (quiz follow-ups, call pick-up). Clicking the line tags
 * the reader in Kit, which stops the rest of that sequence; the Brief keeps coming.
 */
export default function BriefPausedPage() {
    return (
        <LandingFrame label="Founder's Fitness Brief">
            <h1 className={HEADLINE}>Got it.</h1>
            <div className={`${AFTER_TITLE} space-y-5 ${BODY}`}>
                <p>I&apos;ve paused these emails.</p>
                <p>You&apos;ll still get the Brief every Thursday.</p>
            </div>
        </LandingFrame>
    );
}
