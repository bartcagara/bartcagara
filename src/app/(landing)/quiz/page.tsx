import type { Metadata } from "next";
import { COPY } from "@/data/quiz";
import { LandingFrame } from "@/components/landing/LandingFrame";
import { plainText } from "@/components/quiz/ResultParts";
import { RestartQuiz } from "@/components/quiz/RestartQuiz";

const TITLE = "The Restart Quiz | Bart Cagara";
const DESCRIPTION = plainText(COPY.startLine);
/** Link cards: shorter, so LinkedIn doesn't cut it mid-list (Bart, 4 Dec). */
const SHARE_TITLE = "Which one are you? | The Restart Quiz";
const SHARE_DESCRIPTION =
    "I've coached 50+ founders who kept starting over. They all fit one of 4 types. Answer 8 quick questions, and in two minutes you'll know which one you are.";

/**
 * The restart quiz (design: HQ 03_content/ideas/2026-11-20_design_restart-quiz.md).
 * Live since 21 Nov 2026: indexed and in public/sitemap.xml; the result
 * pages (/quiz/<slug>) stay noindex.
 */
export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: {
        canonical: "/quiz"
    },
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://bartcagara.com/quiz",
        siteName: "Bart Cagara",
        title: SHARE_TITLE,
        description: SHARE_DESCRIPTION,
        images: [
            {
                url: "/images/og-quiz-2.jpg",
                width: 1200,
                height: 630,
                alt: "The Restart Quiz: You can lose the weight. You can't keep it off. I've coached 50+ founders who kept starting over, and they all fit one of 4 types. Which one are you?"
            }
        ]
    },
    twitter: {
        card: "summary_large_image",
        title: SHARE_TITLE,
        description: SHARE_DESCRIPTION,
        images: ["/images/og-quiz-2.jpg"],
        creator: "@bartcagara",
        site: "@bartcagara"
    },
    robots: {
        index: true,
        follow: true
    }
};

export default function QuizPage() {
    return (
        <LandingFrame label={COPY.headerLabel}>
            <RestartQuiz />
        </LandingFrame>
    );
}
