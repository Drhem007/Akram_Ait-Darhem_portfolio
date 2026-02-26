"use client";

import React, { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";

interface TypingTextProps {
    text: string;
    /**
     * Average time per character (ms). Lower = faster.
     * The actual per-character delay is randomised around this value
     * to feel natural.
     */
    charSpeed?: number;
    /** Delay (ms) before typing begins (after visibility trigger fires) */
    delay?: number;
    className?: string;
    as?: React.ElementType;
    /** Show blinking cursor while typing */
    showCursor?: boolean;
    /** Keep cursor visible after typing finishes */
    keepCursor?: boolean;
    /**
     * If true, typing starts only when the element scrolls into the viewport.
     * Defaults to false (starts immediately on mount).
     */
    startOnVisible?: boolean;
    /**
     * Character index at which a <br /> is inserted (visual line-break only).
     * The animation continues uninterrupted past this point.
     */
    lineBreakAt?: number;
    /**
     * Character index at which subsequent characters are wrapped in a
     * <span> with `secondaryClassName`. Defaults to "text-secondary".
     */
    colorSplitAt?: number;
    secondaryClassName?: string;
}

/** Returns a random delay in [min, max] ms */
function randBetween(min: number, max: number) {
    return Math.random() * (max - min) + min;
}

export function TypingText({
    text,
    charSpeed = 110,
    delay = 0,
    className,
    as: Component = "span",
    showCursor = true,
    keepCursor = false,
    startOnVisible = false,
    lineBreakAt,
    colorSplitAt,
    secondaryClassName = "text-secondary",
}: TypingTextProps) {
    const [charCount, setCharCount] = useState(0);
    const [isDone, setIsDone] = useState(false);
    // true once we're allowed to start (immediately, or after entering viewport)
    const [triggered, setTriggered] = useState(!startOnVisible);
    const timerRef = useRef<NodeJS.Timeout | null>(null);
    const rootRef = useRef<HTMLElement | null>(null);

    // IntersectionObserver: fires setTriggered(true) once element is visible
    useEffect(() => {
        if (!startOnVisible) return;

        const el = rootRef.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTriggered(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 } // at least 20% visible before firing
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [startOnVisible]);

    // Typing engine — runs only after `triggered` flips to true
    useEffect(() => {
        if (!triggered) return;

        setCharCount(0);
        setIsDone(false);

        let current = 0;

        const typeNext = () => {
            current += 1;
            setCharCount(current);

            if (current < text.length) {
                const ch = text[current - 1];
                const isPunct = /[,.'!?]/.test(ch);
                const base = isPunct ? charSpeed * 1.6 : charSpeed;
                const jitter = randBetween(base * 0.55, base * 1.45);
                timerRef.current = setTimeout(typeNext, jitter);
            } else {
                setIsDone(true);
            }
        };

        // Initial delay before first character
        timerRef.current = setTimeout(typeNext, delay);

        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [triggered, text, charSpeed, delay]);

    /** Build the rendered output character-by-character */
    const renderChars = () => {
        const visible = text.slice(0, charCount);
        const nodes: React.ReactNode[] = [];

        let primaryBuf = "";
        let secondaryBuf = "";

        const flushPrimary = () => {
            if (primaryBuf) {
                nodes.push(
                    <React.Fragment key={`p-${nodes.length}`}>{primaryBuf}</React.Fragment>
                );
                primaryBuf = "";
            }
        };
        const flushSecondary = () => {
            if (secondaryBuf) {
                nodes.push(
                    <span key={`s-${nodes.length}`} className={secondaryClassName}>
                        {secondaryBuf}
                    </span>
                );
                secondaryBuf = "";
            }
        };

        for (let i = 0; i < visible.length; i++) {
            if (lineBreakAt !== undefined && i === lineBreakAt) {
                flushPrimary();
                flushSecondary();
                nodes.push(<br key={`br-${i}`} className="hidden md:block" />);
            }

            if (colorSplitAt !== undefined && i >= colorSplitAt) {
                flushPrimary();
                secondaryBuf += visible[i];
            } else {
                flushSecondary();
                primaryBuf += visible[i];
            }
        }

        flushPrimary();
        flushSecondary();

        return nodes;
    };

    const showCursorNow = showCursor && (!isDone || keepCursor);

    return (
        <Component
            ref={rootRef}
            className={clsx("inline", className)}
        >
            {renderChars()}
            {showCursorNow && (
                <span
                    aria-hidden="true"
                    style={{
                        display: "inline-block",
                        width: "2px",
                        marginLeft: "2px",
                        backgroundColor: "currentColor",
                        verticalAlign: "baseline",
                        animation: "typing-blink 0.75s step-end infinite",
                    }}
                >
                    &nbsp;
                </span>
            )}
            <style>{`
        @keyframes typing-blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
      `}</style>
        </Component>
    );
}
