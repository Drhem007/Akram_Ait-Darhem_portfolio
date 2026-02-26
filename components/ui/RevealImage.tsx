"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface RevealImageProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    direction?: "horizontal" | "vertical-up" | "vertical-down"; // New directions for mask
}

export function RevealImage({ children, className, delay = 0, direction = "horizontal" }: RevealImageProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "0px" });

    // Variants for the PARENT container (the mask)
    // The parent effectively acts as the "window" that opens up.
    // We use clipPath because it's cleaner for masking than width/height transitions which can cause layout shifts.
    const maskVariants = {
        hidden: {
            clipPath:
                direction === "horizontal"
                    ? "inset(0% 100% 0% 0%)" // Hidden from right
                    : direction === "vertical-up"
                        ? "inset(100% 0% 0% 0%)" // Hidden from bottom
                        : "inset(0% 0% 100% 0%)", // Hidden from top
        },
        visible: {
            clipPath: "inset(0% 0% 0% 0%)", // Fully visible
            transition: {
                duration: 1.2,
                ease: [0.21, 0.47, 0.32, 0.98] as any, // Custom smooth ease
                delay: delay,
            },
        },
    };

    // The CHILD (the image itself) stays absolutely still relative to the mask reveals.
    // However, sometimes a slight parallax or opposing scale makes it feel even more "revealed". 
    // We will keep it simple: static image as requested. "the image should stay at its place"

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={maskVariants}
            className={cn("relative overflow-hidden", className)}
        >
            {/* The content inside (Image) is rendered here. 
          Important: The content must be fully sized to the container for this effect to work best. */}
            {children}
        </motion.div>
    );
}
