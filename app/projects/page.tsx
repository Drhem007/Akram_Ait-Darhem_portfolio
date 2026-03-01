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
        category: "Edge AI · Computer Vision",
        duration: "Academic Project",
        description:
            "An IoT-based automated exam access and attendance system powered by Edge AI. A Next.js administration dashboard allows secure database and Excel uploads of authorized student lists to a Raspberry Pi edge device, which performs real-time face recognition to grant or deny physical access.",
        technologies: ["Python", "OpenCV", "Raspberry Pi", "Next.js", "Supabase"],
        highlights: [
            "Built a Next.js administration dashboard allowing secure database/Excel uploads of authorized student lists to a Raspberry Pi edge device.",
            "Developed a Python/OpenCV application on the Raspberry Pi that performs real-time face recognition by matching camera input against a local image repository.",
            "Programmed autonomous hardware logic where face detection triggers a Servo Motor for door access, an OLED Display for status feedback, and a Piezo Buzzer for verification.",
            "Engineered an automated reporting system that generates and sends an Absence List back to the web dashboard upon exam completion for administrative review.",
        ],
        gallery: {
            wokwi: ["/gallery/edge-ai/wokwi/rasperrywokwi.png"],
            realLife: ["/gallery/edge-ai/reallife/Gemini_Generated_Image_q5riwpq5riwpq5ri.png"]
        },
        link: "https://inzgane.netlify.app/",
        github: "https://github.com/Drhem007/face_recognition_system",
    },
    {
        id: "2",
        title: "ATV12 Motor Control",
        image: "/images/industrial-iot.png",
        category: "Industrial IoT · Automation",
        duration: "Academic Project",
        description:
            "An industrial IoT solution for remote monitoring and control of a Schneider Electric Altivar 12 (ATV12) Variable Speed Drive using an ESP32 and the Blynk IoT framework. Engineers can adjust motor parameters, monitor performance metrics, and diagnose faults remotely via a secure interface.",
        technologies: ["C/C++", "ESP32", "Blynk IoT", "Relay Module", "PWM"],
        highlights: [
            "Engineered a remote-control interface for a Schneider Electric ATV12 Variable Speed Drive using an ESP32 and the Blynk IoT framework.",
            "Developed a 5-stage control logic utilizing a 4-channel relay module for discrete preset speeds (LI1–LI4) and a PWM-to-Analog signal chain for 0–10V continuous frequency regulation.",
            "Resolved critical signal conditioning challenges, implementing galvanic isolation to bridge 3.3V microcontroller logic with 24V industrial control circuits.",
        ],
        gallery: {
            wokwi: ["/gallery/atv12/wokwi/Gemini_Generated_Image_fg9yrifg9yrifg9y.png"],
            app: ["/gallery/atv12/appimages/appimage.PNG"],
            realLife: [
                "/gallery/atv12/reallife/IMG_3822.JPG.jpeg",
                "/gallery/atv12/reallife/IMG_3823.JPG.jpeg",
                "/gallery/atv12/reallife/IMG_3824.JPG.jpeg",
                "/gallery/atv12/reallife/IMG_3825.JPG.jpeg"
            ]
        },
        link: "",
        github: "https://github.com/Drhem007/atv12_gateway.git",
    },
    {
        id: "3",
        title: "Bluetooth Bridge",
        image: "/images/bt-bridge.png",
        category: "Mobile · Embedded Systems",
        duration: "Academic Project",
        description:
            "A Bluetooth-Bridge motor control ecosystem featuring a Flutter mobile application with a custom animated speedometer for real-time visual feedback, connected to an Arduino Uno via an HC-05 Bluetooth module for wireless motor speed regulation.",
        technologies: ["Dart", "Flutter", "Bluetooth Classic", "Arduino", "PWM"],
        highlights: [
            "Built a Flutter-based mobile application featuring a custom animated speedometer that provides real-time visual feedback (Green-to-Red) based on the motor's voltage state.",
            "Implemented a persistent Bluetooth socket connection via an HC-05 module, serving as a wireless translator between mobile digital commands and hardware actuators.",
            "Developed Arduino Uno firmware that parses incoming Bluetooth serial streams into high-frequency PWM signals to regulate physical motor rotation and speed.",
        ],
        gallery: {
            wokwi: ["/gallery/bt-bridge/wokwi/Gemini_Generated_Image_s4qrrls4qrrls4qr.png"],
            app: [
                "/gallery/bt-bridge/appimages/home_page.png",
                "/gallery/bt-bridge/appimages/page.png",
                "/gallery/bt-bridge/appimages/page2.png"
            ],
            realLife: ["/gallery/bt-bridge/reallife/Gemini_Generated_Image_yb1m19yb1m19yb1m.png"]
        },
        link: "",
        github: "https://github.com/Drhem007/Bluetooth_Motor_Control.git",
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
                        A collection of my work in embedded systems, IoT, and Edge AI.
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
                                <p className="text-gray-500 font-medium uppercase tracking-wider text-sm mt-1">{project.category || `${project.technologies[0]} / ${project.technologies[1]}`}</p>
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
