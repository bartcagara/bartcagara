"use client";

import { useState } from "react";
import styles from "./homepage.module.css";

interface YouTubeLiteProps {
    videoId: string;
    title?: string;
    /** Fill the parent's width at 16:9 (the proof grid) instead of the fixed size. */
    fluid?: boolean;
}

/**
 * YouTubeLite - Lazy-loading YouTube embed component
 * Displays a self-hosted thumbnail initially (nothing reaches YouTube on page
 * view), loads the full iframe only on user click
 * Saves ~300KB per video on initial page load
 */
export function YouTubeLite({ videoId, title = "YouTube video", fluid = false }: YouTubeLiteProps) {
    const size = fluid ? ` ${styles.youtubeFluid}` : "";
    const [isLoaded, setIsLoaded] = useState(false);

    if (isLoaded) {
        return (
            <div className={`${styles.youtubeLite}${size}`}>
                <iframe
                    src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                    title={title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                />
            </div>
        );
    }

    return (
        <button
            onClick={() => setIsLoaded(true)}
            className={`${styles.youtubeLite}${size} relative block p-0 bg-black cursor-pointer group overflow-hidden`}
            aria-label={`Play ${title}`}
        >
            <img
                src={`/images/client-interviews/${videoId}.jpg`}
                alt=""
                className="w-full h-full object-cover"
                loading="lazy"
                aria-hidden="true"
            />

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[68px] h-[48px] bg-red-600/90 rounded-xl transition-colors group-hover:bg-red-600" aria-hidden="true">
                <svg viewBox="0 0 68 48" className="w-full h-full text-white">
                    <path d="M 27,18 36,24 27,30 Z" fill="currentColor" />
                </svg>
            </div>
        </button>
    );
}
