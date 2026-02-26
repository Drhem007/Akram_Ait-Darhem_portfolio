"use client";

import { useEffect, useRef } from "react";

export function HeroVideo() {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        // Ensure the video keeps playing if the browser paused it mid-playback
        // (e.g. because it scrolled out of view). Do NOT resume if it ended naturally.
        const keepPlaying = () => {
            if (video.paused && !video.ended) {
                video.play().catch(() => {
                    // Autoplay may be blocked; ignore silently.
                });
            }
        };

        // Listen for any pause event the browser fires and override it
        video.addEventListener("pause", keepPlaying);

        // Also use Visibility / Page-visibility API to resume on tab switch back
        const handleVisibility = () => {
            if (document.visibilityState === "visible") {
                keepPlaying();
            }
        };
        document.addEventListener("visibilitychange", handleVisibility);

        // IntersectionObserver: when the video element leaves the viewport
        // the browser may throttle / pause it — force play when it re-enters
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        keepPlaying();
                    }
                });
            },
            { threshold: 0 }
        );
        observer.observe(video);

        return () => {
            video.removeEventListener("pause", keepPlaying);
            document.removeEventListener("visibilitychange", handleVisibility);
            observer.disconnect();
        };
    }, []);

    return (
        <div
            className="absolute left-0 right-0 bottom-0 overflow-hidden pointer-events-none"
            aria-hidden="true"
            style={{ zIndex: -10, top: "-120px", backgroundColor: "#FFFFFF" }}
        >
            {/* Video */}
            <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                className="absolute top-0 h-[75%] w-auto object-cover"
                style={{
                    left: "35%",
                    mixBlendMode: "multiply",
                    filter: "contrast(105%) brightness(105%)",
                    maskImage: "radial-gradient(ellipse 80% 85% at 55% 45%, black 30%, transparent 100%)",
                    WebkitMaskImage: "radial-gradient(ellipse 80% 85% at 55% 45%, black 30%, transparent 100%)",
                }}
            >
                <source src="/hero-bg.mp4" type="video/mp4" />
            </video>

            {/* Left fade */}
            <div
                className="absolute inset-y-0 left-0"
                style={{
                    width: "35%",
                    background: "linear-gradient(to right, white 30%, transparent 100%)",
                }}
            />

            {/* Bottom fade */}
            <div
                className="absolute bottom-0 left-0 right-0"
                style={{
                    height: "30%",
                    background: "linear-gradient(to bottom, transparent 0%, white 100%)",
                }}
            />
        </div>
    );
}
