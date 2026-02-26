"use client";

import React, { useState } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import { TypingText } from "@/components/ui/TypingText";
import { ProjectModal, Project } from "@/components/ui/ProjectModal";

const projects: Project[] = [
    {
        id: "1",
        title: "Edge AI Access",
        image: "/images/edge-ai.png",
        description: "A comprehensive Edge AI system designed to process video feeds in real-time on low-power devices. This project leverages optimized deep learning models deployed on Raspberry Pi to detect unauthorized access in restricted areas. It features instant alerts, cloud logging, and a user-friendly dashboard for monitoring security status.",
        technologies: ["Python", "TensorFlow Lite", "Raspberry Pi", "OpenCV", "Flask"],
        link: "https://github.com/akram/edge-ai", // Mock link
        github: "https://github.com/akram/edge-ai",
    },
    {
        id: "2",
        title: "ATV12 Motor Control",
        image: "/images/industrial-iot.png",
        description: "An industrial IoT solution for remote monitoring and control of ATV12 variable frequency drives. This system enables engineers to adjust motor parameters, monitor performance metrics like current and voltage, and diagnose faults remotely via a secure web interface. Built with robustness and reliability in mind for industrial environments.",
        technologies: ["C++", "ESP32", "Modbus RTU", "React", "WebSockets"],
        link: "https://github.com/akram/atv12-control", // Mock link
        github: "https://github.com/akram/atv12-control",
    },
    {
        id: "3",
        title: "Bluetooth Bridge",
        image: "/images/bt-bridge.png",
        description: "A versatile bridge application that connects legacy Bluetooth Classic devices to modern BLE-enabled smartphones. This project solves compatibility issues in industrial settings, allowing seamless communication between updated control systems and older hardware. It includes a custom protocol for data translation and buffering.",
        technologies: ["Dart", "Flutter", "Bluetooth Classic", "BLE", "Android/iOS"],
        link: "https://github.com/akram/bt-bridge", // Mock link
        github: "https://github.com/akram/bt-bridge",
    },
];

export default function ProjectsPage() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    return (
        <div className="container mx-auto px-6 md:px-12 pt-8 md:pt-16">
            <FadeIn>
                <div className="mb-16 md:mb-24 text-center md:text-left">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-secondary mb-6">
                        <TypingText text="PROJECTS" charSpeed={74} showCursor={false} />
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl">
                        A collection of my recent work in web development and design.
                    </p>
                </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 md:gap-12">
                {projects.map((project, index) => (
                    <FadeIn key={project.id} delay={index * 0.1}>
                        <div
                            onClick={() => setSelectedProject(project)}
                            className="group block space-y-4 cursor-pointer"
                        >
                            <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 rounded-2xl">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/20 transition-colors duration-300" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-secondary group-hover:text-black transition-colors">{project.title}</h3>
                                {/* Displaying first technology as category for now, or could map a category field if added back */}
                                <p className="text-gray-500 font-medium uppercase tracking-wider text-sm mt-1">{project.technologies[0]} / {project.technologies[1]}</p>
                            </div>
                        </div>
                    </FadeIn>
                ))}
            </div>

            <ProjectModal
                project={selectedProject}
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </div>
    );
}
