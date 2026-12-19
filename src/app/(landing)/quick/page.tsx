import { LandingFrame } from "@/components/landing/LandingFrame";
import { AFTER_TITLE, BEFORE_BOX, BODY, HEADLINE } from "@/components/landing/style";
import { TimePicker } from "@/components/home/TimePicker";
import { QUICK_BOOKING } from "@/lib/cal";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Book a call for someone | Bart Cagara",
    robots: { index: false, follow: false },
};

/**
 * Bart's own page, linked from nowhere: he agrees a time in a LinkedIn chat and
 * books the man himself, with a name and an email. Starts on Eastern Time, not
 * Bart's Warsaw, because the zone chosen here is the one the man's emails use.
 */
export default function QuickBookingPage() {
    return (
        <LandingFrame label="Quick booking">
            <h1 className={HEADLINE}>Book a call for him.</h1>

            <p className={`${AFTER_TITLE} ${BODY}`}>
                Set his time zone, pick the time, then type his name and email.
                <strong className="block mt-2 font-bold text-bleu-nuit">His emails show the time zone you choose here.</strong>
            </p>

            <div id="book-call" className={`${BEFORE_BOX} border-2 border-bleu-nuit bg-white shadow-brutal-md`}>
                <TimePicker event={QUICK_BOOKING} startZone="America/New_York" />
            </div>
        </LandingFrame>
    );
}
