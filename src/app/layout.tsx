import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ErrorReporter from "@/components/ui/ErrorReporter";
import { PostHogProviderClient } from "./providers";
import { PostHogPageView } from "@/components/analytics/PostHogPageView";
import { ServiceWorkerRegistrar } from "@/components/pwa/ServiceWorkerRegistrar";
import { Suspense } from "react";
import { RELOAD_ON_MISSING_FILE } from "@/lib/reload-on-missing-file";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  preload: true,
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: "Get in shape one last time. | Bart Cagara",
  description: "Six months, one-to-one, for founders who played sports and can lose the weight, but can't keep it off. Make this your last restart.",
  authors: [{ name: "Bart Cagara", url: "https://bartcagara.com" }],
  creator: "Bart Cagara",
  publisher: "Bart Cagara",
  metadataBase: new URL("https://bartcagara.com"),
  alternates: {
    canonical: "/"
  },
  category: "Health & Fitness",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://bartcagara.com",
    siteName: "Founder Athlete OS",
    title: "Get in shape one last time. | Bart Cagara",
    description: "Six months, one-to-one, for founders who played sports and can lose the weight, but can't keep it off. Make this your last restart.",
    images: [
      {
        url: "/images/og-home-2.jpg",
        width: 1200,
        height: 630,
        alt: "Get in shape one last time. Six months, one-to-one, for founders who played sports and can lose the weight, but can't keep it off."
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Get in shape one last time. | Bart Cagara",
    description: "Six months, one-to-one, for founders who played sports and can lose the weight, but can't keep it off. Make this your last restart.",
    images: ["/images/og-home-2.jpg"],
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: RELOAD_ON_MISSING_FILE }} />

        {/* Theme Color for Mobile Browsers */}
        <meta name="theme-color" content="#09071D" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

        {/* Resource Hints - Only critical for initial load */}
        {/* PostHog proxy, our own domain: preconnect so the first events
            establish their connection sooner. Inter is self-hosted by
            next/font, so no font host is contacted. */}
        <link rel="preconnect" href="https://e.bartcagara.com" />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <PostHogProviderClient>
          <Suspense fallback={null}>
            <PostHogPageView />
          </Suspense>
          <ErrorReporter />
          <ServiceWorkerRegistrar />

          <div className="min-h-screen flex flex-col">
            {children}
          </div>
        </PostHogProviderClient>
      </body>
    </html>
  );
}
