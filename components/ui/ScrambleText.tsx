"use client";

import React, { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";

interface ScrambleTextProps {
    text: string;
    duration?: number; // Duration for load animation
    hoverDuration?: number; // Duration for hover animation
    speed?: number;
    trigger?: "load" | "hover" | "always" | "both";
    start?: boolean; // Signal to start animation
    className?: string;
    as?: React.ElementType;
}

const CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ ";

export function ScrambleText({
    text,
    duration = 1000,
    hoverDuration = 500,
    speed = 50,
    trigger = "load",
    start = false,
    className,
    as: Component = "span",
}: ScrambleTextProps) {
    const [displayText, setDisplayText] = useState(text);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const scramble = (activeDuration: number) => {
        if (intervalRef.current) clearInterval(intervalRef.current);

        let startTime = Date.now();
        const length = text.length;

        intervalRef.current = setInterval(() => {
            const elapsedTime = Date.now() - startTime;
            const progress = Math.min(elapsedTime / activeDuration, 1);

            // Number of characters to fix from the start
            const revealCount = Math.floor(progress * length);

            let scrambled = "";
            for (let i = 0; i < length; i++) {
                if (i < revealCount) {
                    scrambled += text[i];
                } else if (text[i] === " " || text[i] === "," || text[i] === ".") {
                    // Preserve specific punctuation if desired, or just space?
                    // User said: "only use upper cases letter, no special caracters, no commas"
                    // This might mean NO commas in the RANDOM part.
                    // But if the Text is "HI, I'M", it has comma.
                    // If I preserve it here, it stays. 
                    // If I DON'T preserve it, it will eventually be revealed at the end (revealCount increments).
                    // But *during* scramble, if I want ONLY uppercase, I should generate uppercase.
                    // The only issue is if `text[i]` is comma, and `i < revealCount`, it shows comma.
                    // If `i > revealCount`, we show random char.
                    // If `text[i]` is comma and `i > revealCount`? Random char.
                    // So if punctuation is part of final text, it reveals naturally.
                    // The loop below handles the RANDOM part in the `else` block. 
                    // The `CHARACTERS` string is now clean. 
                    // Logic:
                    // if (i < revealCount) -> show final char (comma/dot included).
                    // else if (text[i] === " ") -> show space (preserve structure).
                    // else -> show random uppercase char.
                    // This fulfills "no random special chars".
                    if (text[i] === " ") {
                        scrambled += " ";
                    } else {
                        scrambled += CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
                    }
                } else if (text[i] === " ") {
                    scrambled += " ";
                } else {
                    scrambled += CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
                }
            }

            // Clean up logic to match the simplified version I want:
            /*
            if (i < revealCount) {
                scrambled += text[i];
            } else if (text[i] === " ") {
                scrambled += " ";
            } else {
                scrambled += CHARACTERS[...];
            }
            */

            // Wait, if I want to enforce "NO COMMAS" even in the final text?
            // User: "please only use upper cases letter, no special caracters, no commas, nothing, only uppercases letter"
            // If the source text is "HI, I'M", and user says NO COMMAS, maybe I should strip them?
            // "themain TitlE 'HI, I'M AKRAM.'" 
            // If I show "HI I M AKRAM" it looks broken.
            // I will assume the constraint applies to the SCRAMBLING phase (the random noise).
            // So ensuring CHARACTERS is clean is key.

            setDisplayText(scrambled);

            if (progress >= 1) {
                if (intervalRef.current) clearInterval(intervalRef.current);
                setDisplayText(text);
            }
        }, speed);
    };

    useEffect(() => {
        if (trigger === "load" || trigger === "always" || trigger === "both") {
            scramble(duration);
        }
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [trigger, duration, text]);

    useEffect(() => {
        if (start) {
            scramble(hoverDuration || duration);
        }
    }, [start, hoverDuration, duration]);

    return (
        <Component
            className={clsx(className)}
            onMouseEnter={() => {
                if (trigger === 'hover' || trigger === 'both') {
                    scramble(hoverDuration);
                }
            }}
        >
            {displayText}
        </Component>
    );
}
