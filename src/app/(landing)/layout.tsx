import { BookingPopup } from "@/components/home/BookingPopup";
import { CalBookingTracker } from "@/components/analytics/CalBookingTracker";

export default function LandingLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            {/* Makes booking buttons (e.g. the opt-in success CTA) open the
                booking box, loading Cal.com on that press. */}
            <BookingPopup />
            <CalBookingTracker />
            <main>
                {children}
            </main>
        </>
    );
}
