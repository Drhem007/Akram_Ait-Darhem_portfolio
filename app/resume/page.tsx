"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { FlipButton } from "@/components/ui/FlipButton";
import { TypingText } from "@/components/ui/TypingText";
import {
    Mail,
    Phone,
    MapPin,
    GraduationCap,
    Code2,
    Cpu,
    Wrench,
    Globe,
    BrainCircuit,
    Database,
    ChevronRight,
} from "lucide-react";

/* ─── Data ────────────────────────────────────────────────────────── */

const summary =
    "Electrical Engineering student at École Polytechnique d'Agadir, specializing in embedded systems and automation. Proven track record in end-to-end IoT, Edge AI, and motor control. Seeking a Summer 2026 internship to apply hardware-software integration and real-time programming to complex engineering challenges.";

const education = [
    {
        degree: "Engineering Cycle — Electrical Engineering",
        school: "École Polytechnique d'Agadir",
        period: "2025 – Present",
        description:
            "Specializing in Electrical Engineering with focus on embedded systems, automation, and industrial control.",
    },
    {
        degree: "Preparatory Cycle — Math, Physics & Engineering Sciences",
        school: "École Polytechnique d'Agadir",
        period: "2023 – 2025",
        description:
            "Intensive program in Advanced Mathematics, Physics, and Engineering Sciences.",
    },
    {
        degree: "Baccalauréat — Mathematical Sciences (Engineering Science)",
        school: "Alqalam",
        period: "2010 – 2023",
        description:
            "Baccalauréat Mathématique Scientifique with a specialization in Engineering Science.",
    },
];

const skillCategories = [
    {
        title: "Languages",
        icon: Code2,
        items: ["C/C++", "Python", "Flutter / Dart", "JavaScript"],
    },
    {
        title: "IoT & Data",
        icon: Database,
        items: ["Blynk IoT", "Supabase", "Git / GitHub", "Power BI (DAX)", "Excel"],
    },
    {
        title: "AI-Augmented Engineering",
        icon: BrainCircuit,
        items: [
            "Advanced Prompt Engineering",
            "Rapid code generation",
            "Hardware debugging with AI",
        ],
    },
    {
        title: "Microcontrollers",
        icon: Cpu,
        items: ["ESP32", "Arduino Uno", "Raspberry Pi (Edge AI)", "PICs"],
    },
    {
        title: "Prototyping",
        icon: Wrench,
        items: [
            "Circuit Troubleshooting",
            "Galvanic Isolation",
            "PWM Actuators",
            "Servo / OLED Interfacing",
        ],
    },
];

const spokenLanguages = [
    { name: "English", level: "Professional" },
    { name: "French", level: "Professional" },
    { name: "Arabic", level: "Native" },
];

const contact = {
    email: "akram.aitdarhem@e-polytechnique.ma",
    phone: "+212-622-857-864",
    location: "Agadir, Morocco",
};

/* ─── Component ───────────────────────────────────────────────────── */

export default function ResumePage() {
    return (
        <div className="container mx-auto px-6 md:px-12 pt-8 md:pt-16 pb-16">
            {/* Header */}
            <FadeIn>
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-6">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-navy">
                        <TypingText text="RESUME" charSpeed={74} showCursor={false} />
                    </h1>
                    <FlipButton href="/cv.pdf" flipText="CLICK!" download="Akram_Ait-Darhem_CV.pdf">
                        DOWNLOAD CV
                    </FlipButton>
                </div>
            </FadeIn>

            {/* Summary Banner */}
            <FadeIn delay={0.1}>
                <div className="relative mb-16 p-6 md:p-8 rounded-2xl bg-navy text-white overflow-hidden">
                    {/* Decorative grid dots */}
                    <div
                        className="absolute inset-0 opacity-[0.04]"
                        style={{
                            backgroundImage:
                                "radial-gradient(circle, white 1px, transparent 1px)",
                            backgroundSize: "24px 24px",
                        }}
                    />
                    <p className="relative text-base md:text-lg leading-relaxed font-light tracking-wide">
                        {summary}
                    </p>
                </div>
            </FadeIn>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
                {/* ── Left Sidebar ────────────────────────────────── */}
                <div className="space-y-10 lg:col-span-1">
                    {/* Contact */}
                    <FadeIn delay={0.15}>
                        <h2 className="text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase mb-5">
                            Contact
                        </h2>
                        <div className="space-y-4">
                            <a
                                href={`mailto:${contact.email}`}
                                className="flex items-center gap-3 text-gray-600 hover:text-navy transition-colors group"
                            >
                                <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-navy/5 group-hover:bg-navy/10 transition-colors">
                                    <Mail className="w-4 h-4 text-navy" />
                                </span>
                                <span className="text-sm">{contact.email}</span>
                            </a>
                            <a
                                href={`tel:${contact.phone}`}
                                className="flex items-center gap-3 text-gray-600 hover:text-navy transition-colors group"
                            >
                                <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-navy/5 group-hover:bg-navy/10 transition-colors">
                                    <Phone className="w-4 h-4 text-navy" />
                                </span>
                                <span className="text-sm">{contact.phone}</span>
                            </a>
                            <div className="flex items-center gap-3 text-gray-600">
                                <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-navy/5">
                                    <MapPin className="w-4 h-4 text-navy" />
                                </span>
                                <span className="text-sm">{contact.location}</span>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Spoken Languages */}
                    <FadeIn delay={0.2}>
                        <h2 className="text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase mb-5">
                            Languages
                        </h2>
                        <div className="space-y-3">
                            {spokenLanguages.map((lang) => (
                                <div
                                    key={lang.name}
                                    className="flex items-center justify-between"
                                >
                                    <div className="flex items-center gap-3">
                                        <Globe className="w-4 h-4 text-navy/50" />
                                        <span className="text-sm text-gray-700 font-medium">
                                            {lang.name}
                                        </span>
                                    </div>
                                    <span className="text-xs text-gray-400 tracking-wide">
                                        {lang.level}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </FadeIn>

                    {/* Skills */}
                    <FadeIn delay={0.25}>
                        <h2 className="text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase mb-5">
                            Skills
                        </h2>
                        <div className="space-y-6">
                            {skillCategories.map((cat) => {
                                const Icon = cat.icon;
                                return (
                                    <div key={cat.title}>
                                        <div className="flex items-center gap-2 mb-3">
                                            <Icon className="w-4 h-4 text-navy" />
                                            <h3 className="text-sm font-semibold text-gray-800">
                                                {cat.title}
                                            </h3>
                                        </div>
                                        <div className="flex flex-wrap gap-1.5">
                                            {cat.items.map((item) => (
                                                <span
                                                    key={item}
                                                    className="px-3 py-1 text-xs font-medium text-navy bg-navy/5 rounded-full border border-navy/8 hover:bg-navy/10 transition-colors cursor-default"
                                                >
                                                    {item}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </FadeIn>
                </div>

                {/* ── Right Column: Education ─────────────────────── */}
                <div className="lg:col-span-2 space-y-10">
                    <FadeIn delay={0.2}>
                        <div className="flex items-center gap-3 mb-8">
                            <GraduationCap className="w-5 h-5 text-navy" />
                            <h2 className="text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase">
                                Education
                            </h2>
                        </div>

                        {/* Timeline */}
                        <div className="relative">
                            {/* Vertical line */}
                            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gray-200" />

                            <div className="space-y-10">
                                {education.map((edu, index) => (
                                    <FadeIn key={index} delay={0.25 + index * 0.1}>
                                        <div className="relative pl-8">
                                            {/* Timeline dot */}
                                            <div className="absolute left-0 top-2 w-[15px] h-[15px] rounded-full bg-white border-[3px] border-navy z-10" />

                                            <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-2 gap-1">
                                                <h3 className="text-lg md:text-xl font-bold text-gray-900">
                                                    {edu.degree}
                                                </h3>
                                                <span className="text-sm text-navy font-semibold tracking-wide whitespace-nowrap">
                                                    {edu.period}
                                                </span>
                                            </div>
                                            <h4 className="text-base text-secondary font-semibold mb-2">
                                                {edu.school}
                                            </h4>
                                            <p className="text-gray-500 leading-relaxed text-sm">
                                                {edu.description}
                                            </p>
                                        </div>
                                    </FadeIn>
                                ))}
                            </div>
                        </div>
                    </FadeIn>

                    {/* Quick Stats */}
                    <FadeIn delay={0.5}>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
                            {[
                                { label: "Projects", value: "3+" },
                                { label: "Technologies", value: "15+" },
                                { label: "Microcontrollers", value: "4" },
                                { label: "Languages", value: "3" },
                            ].map((stat) => (
                                <div
                                    key={stat.label}
                                    className="text-center p-5 rounded-xl bg-gray-50 border border-gray-100 hover:border-navy/20 hover:shadow-sm transition-all duration-300"
                                >
                                    <div className="text-2xl md:text-3xl font-bold text-navy mb-1">
                                        {stat.value}
                                    </div>
                                    <div className="text-xs text-gray-400 font-medium tracking-wider uppercase">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </FadeIn>

                    {/* CTA */}
                    <FadeIn delay={0.55}>
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-6 rounded-xl bg-gray-50 border border-gray-100 mt-6">
                            <div className="flex-1">
                                <h3 className="text-lg font-bold text-gray-900 mb-1">
                                    Interested in working together?
                                </h3>
                                <p className="text-sm text-gray-500">
                                    Check out my projects or get in touch directly.
                                </p>
                            </div>
                            <FlipButton href="/projects" variant="primary" flipText="LET'S GO">
                                VIEW PROJECTS
                            </FlipButton>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </div>
    );
}
