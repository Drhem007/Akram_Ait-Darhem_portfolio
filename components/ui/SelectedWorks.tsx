"use client";

import React, { useState } from "react";
import { RevealImage } from "./RevealImage";
import Link from "next/link";
import { ScrambleText } from "@/components/ui/ScrambleText";

interface Project {
    id: string;
    title: string;
    image: string;
    href: string;
}

const projects: Project[] = [
    {
        id: "1",
        title: "Edge AI Access",
        image: "/images/edge-ai.png",
        href: "/projects",
    },
    {
        id: "2",
        title: "ATV12 Motor Control",
        image: "/images/industrial-iot.png",
        href: "/projects",
    },
    {
        id: "3",
        title: "Bluetooth Bridge",
        image: "/images/bt-bridge.png",
        href: "/projects",
    },
];

export function SelectedWorks() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <div className="w-full px-2 md:px-4 lg:px-6 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
                {projects.map((project, index) => (
                    <div className="w-full" key={project.id}>
                        <RevealImage
                            delay={0.2}
                            direction={index === 1 ? "vertical-up" : "vertical-down"}
                            className="block h-full"
                        >
                            <Link
                                href={project.href}
                                className="block relative aspect-[16/11] overflow-hidden bg-gray-100 rounded-2xl group"
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                            >
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />

                                <div className="absolute bottom-6 left-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <h3 className="text-white text-2xl font-bold uppercase tracking-widest drop-shadow-md">
                                        <ScrambleText
                                            text={project.title}
                                            trigger="hover"
                                            start={hoveredIndex === index}
                                            hoverDuration={500}
                                            className="text-white"
                                        />
                                    </h3>
                                </div>
                            </Link>
                        </RevealImage>
                    </div>
                ))}
            </div>
        </div>
    );
}
