"use client";

import React, { FC } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface FlipButtonProps {
    children: React.ReactNode;
    href: string;
    flipText?: string;
    className?: string;
    variant?: "outline" | "primary";
    download?: boolean | string;
}

export const FlipButton: FC<FlipButtonProps> = ({
    children,
    href,
    flipText = "CLICK!",
    className,
    variant = "outline",
    download,
}) => {
    const [isHovered, setIsHovered] = React.useState(false);

    // Variant Styles Configuration
    const variants = {
        outline: {
            front: "border-2 border-navy text-navy bg-white",
            back: "bg-black text-white border-2 border-black",
        },
        primary: {
            front: "bg-secondary text-black border-2 border-secondary",
            back: "bg-black text-white border-2 border-black",
        },
    };

    const styles = variants[variant];

    const inner = (
        <motion.div
            className="relative w-full h-full"
            style={{ transformStyle: "preserve-3d" }}
            animate={{ rotateX: isHovered ? 180 : 0 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        >
            {/* Front Face */}
            <div
                className={cn(
                    "absolute inset-0 flex items-center justify-center font-semibold uppercase tracking-wide",
                    styles.front
                )}
                style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "translateZ(1px)"
                }}
            >
                {children}
            </div>

            {/* Back Face */}
            <div
                className={cn(
                    "absolute inset-0 flex items-center justify-center font-bold uppercase tracking-widest",
                    styles.back
                )}
                style={{
                    transform: "rotateX(180deg) translateZ(1px)",
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden"
                }}
            >
                {flipText}
            </div>
        </motion.div>
    );

    const wrapperClassName = cn("block perspective-1000 group w-48 h-14 cursor-pointer", className);

    if (download !== undefined) {
        return (
            <a
                href={href}
                download={typeof download === "string" ? download : true}
                className={wrapperClassName}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                {inner}
            </a>
        );
    }

    return (
        <Link
            href={href}
            className={wrapperClassName}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {inner}
        </Link>
    );
};
