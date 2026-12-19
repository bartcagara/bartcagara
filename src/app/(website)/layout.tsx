import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BookingPopup } from "@/components/home/BookingPopup";
import { CalBookingTracker } from "@/components/analytics/CalBookingTracker";

export default function WebsiteLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <BookingPopup />
            <CalBookingTracker />
            <Navbar />
            <main className="flex-1">
                {children}
            </main>
            <Footer />
        </>
    );
}
