"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Github, ExternalLink, ChevronRight, Layers, ImageIcon } from "lucide-react";

export interface ProjectGallery {
    wokwi?: string[];
    app?: string[];
    realLife?: string[];
}

export interface Project {
    id: string;
    title: string;
    image: string;
    description: string;
    technologies: string[];
    link?: string;
    github?: string;
    highlights?: string[];
    category?: string;
    gallery?: ProjectGallery;
    duration?: string;
}

interface ProjectModalProps {
    project: Project | null;
    isOpen: boolean;
    onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
    // Prevent scrolling when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    // Close on Escape key
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        if (isOpen) window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, onClose]);

    return (
        <AnimatePresence>
            {isOpen && project && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md"
                    />

                    {/* Modal Container */}
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.92, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.92, y: 30 }}
                            transition={{ type: "spring", duration: 0.6, bounce: 0.2 }}
                            className="relative w-full max-w-5xl max-h-[92vh] bg-white rounded-2xl shadow-2xl overflow-hidden pointer-events-auto flex flex-col"
                        >
                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 z-20 p-2.5 bg-white/20 backdrop-blur-lg rounded-full hover:bg-white/40 transition-all duration-200 group border border-white/30"
                                aria-label="Close modal"
                            >
                                <X className="w-5 h-5 text-white group-hover:rotate-90 transition-transform duration-300" />
                            </button>

                            {/* Scrollable content */}
                            <div className="overflow-y-auto flex-1 overscroll-contain">
                                {/* Hero Banner */}
                                <div className="relative w-full h-64 md:h-80 lg:h-96 overflow-hidden flex-shrink-0">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="absolute inset-0 w-full h-full object-cover"
                                    />
                                    {/* Gradient overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                                    {/* Title overlay */}
                                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                                        {project.category && (
                                            <motion.span
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.2 }}
                                                className="inline-block px-3 py-1 mb-3 text-xs font-semibold tracking-widest text-white/90 uppercase bg-white/15 backdrop-blur-sm rounded-full border border-white/20"
                                            >
                                                {project.category}
                                            </motion.span>
                                        )}
                                        <motion.h2
                                            initial={{ opacity: 0, y: 15 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.25 }}
                                            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight"
                                        >
                                            {project.title}
                                        </motion.h2>
                                        {project.duration && (
                                            <motion.p
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.3 }}
                                                className="text-white/70 text-sm mt-2 tracking-wide"
                                            >
                                                {project.duration}
                                            </motion.p>
                                        )}
                                    </div>
                                </div>

                                {/* Content Body */}
                                <div className="p-6 md:p-10 space-y-8">
                                    {/* Tech Stack */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 }}
                                    >
                                        <div className="flex items-center gap-2 mb-4">
                                            <Layers className="w-4 h-4 text-gray-400" />
                                            <h3 className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
                                                Tech Stack
                                            </h3>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {project.technologies.map((tech, i) => (
                                                <motion.span
                                                    key={tech}
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    transition={{ delay: 0.35 + i * 0.05 }}
                                                    className="px-4 py-1.5 text-xs font-semibold tracking-wider text-navy uppercase bg-navy/5 rounded-full border border-navy/10 hover:bg-navy/10 transition-colors"
                                                >
                                                    {tech}
                                                </motion.span>
                                            ))}
                                        </div>
                                    </motion.div>

                                    {/* Divider */}
                                    <div className="w-full h-px bg-gray-100" />

                                    {/* Overview */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.4 }}
                                    >
                                        <h3 className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-4">
                                            Overview
                                        </h3>
                                        <p className="text-gray-600 leading-relaxed text-base md:text-lg">
                                            {project.description}
                                        </p>
                                    </motion.div>

                                    {/* Key Highlights */}
                                    {project.highlights && project.highlights.length > 0 && (
                                        <>
                                            <div className="w-full h-px bg-gray-100" />
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.45 }}
                                            >
                                                <h3 className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-5">
                                                    Key Highlights
                                                </h3>
                                                <ul className="space-y-4">
                                                    {project.highlights.map((highlight, i) => (
                                                        <motion.li
                                                            key={i}
                                                            initial={{ opacity: 0, x: -10 }}
                                                            animate={{ opacity: 1, x: 0 }}
                                                            transition={{ delay: 0.5 + i * 0.08 }}
                                                            className="flex items-start gap-3"
                                                        >
                                                            <ChevronRight className="w-4 h-4 text-navy mt-1 flex-shrink-0" />
                                                            <span className="text-gray-600 leading-relaxed">
                                                                {highlight}
                                                            </span>
                                                        </motion.li>
                                                    ))}
                                                </ul>
                                            </motion.div>
                                        </>
                                    )}

                                    {/* Gallery Section */}
                                    {project.gallery && (project.gallery.wokwi?.length || project.gallery.app?.length || project.gallery.realLife?.length) ? (
                                        <>
                                            <div className="w-full h-px bg-gray-100" />
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.55 }}
                                            >
                                                <h3 className="text-xs font-semibold tracking-widest text-gray-400 uppercase mb-5">
                                                    Gallery
                                                </h3>

                                                {/* Circuit Diagrams (Wokwi) */}
                                                {project.gallery.wokwi && project.gallery.wokwi.length > 0 && (
                                                    <div className="mb-8">
                                                        <h4 className="text-sm font-medium text-gray-700 mb-3">Circuit Diagrams</h4>
                                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                            {project.gallery.wokwi.map((img, i) => (
                                                                <div key={i} className="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
                                                                    <img src={img} alt={`${project.title} circuit diagram ${i + 1}`} className="absolute inset-0 w-full h-full object-cover" />
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}

                                                {/* App Interface */}
                                                {project.gallery.app && project.gallery.app.length > 0 && (
                                                    <div className="mb-8">
                                                        <h4 className="text-sm font-medium text-gray-700 mb-3">App Interface</h4>
                                                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                                            {project.gallery.app.map((img, i) => (
                                                                <div key={i} className="relative aspect-[9/16] rounded-xl overflow-hidden bg-gray-100 p-2">
                                                                    <img src={img} alt={`${project.title} app interface ${i + 1}`} className="absolute inset-0 w-full h-full object-contain" />
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Real Life Setup */}
                                                {project.gallery.realLife && project.gallery.realLife.length > 0 && (
                                                    <div className="mb-0">
                                                        <h4 className="text-sm font-medium text-gray-700 mb-3">Real Life Setup</h4>
                                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                            {project.gallery.realLife.map((img, i) => (
                                                                <div key={i} className="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
                                                                    <img src={img} alt={`${project.title} real life setup ${i + 1}`} className="absolute inset-0 w-full h-full object-cover" />
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </motion.div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="w-full h-px bg-gray-100" />
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.55 }}
                                                className="flex flex-col items-center justify-center py-8 rounded-xl bg-gray-50/80 border border-dashed border-gray-200"
                                            >
                                                <ImageIcon className="w-8 h-8 text-gray-300 mb-3" />
                                                <p className="text-sm text-gray-400 font-medium">
                                                    Project gallery coming soon
                                                </p>
                                                <p className="text-xs text-gray-300 mt-1">
                                                    Screenshots, demos & more will be added here
                                                </p>
                                            </motion.div>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Links Footer — pinned at bottom */}
                            {(project.link || project.github) && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6 }}
                                    className="flex-shrink-0 p-6 md:px-10 border-t border-gray-100 bg-gray-50/50"
                                >
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        {project.link && (
                                            <a
                                                href={project.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex-1 inline-flex items-center justify-center gap-2 h-12 px-6 bg-navy text-white text-sm font-semibold uppercase tracking-wide rounded-lg hover:bg-navy-hover hover:shadow-lg transition-all duration-300 active:scale-[0.98]"
                                            >
                                                Live Demo
                                                <ExternalLink className="w-4 h-4" />
                                            </a>
                                        )}
                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex-1 inline-flex items-center justify-center gap-2 h-12 px-6 bg-transparent text-navy text-sm font-semibold uppercase tracking-wide rounded-lg border-2 border-navy hover:bg-navy hover:text-white transition-all duration-300 active:scale-[0.98]"
                                            >
                                                Source Code
                                                <Github className="w-4 h-4" />
                                            </a>
                                        )}
                                    </div>
                                </motion.div>
                            )}
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    );
}
