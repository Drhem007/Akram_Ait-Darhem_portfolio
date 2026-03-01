"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, X, Send, ArrowRight } from "lucide-react";

export function ContactWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [formState, setFormState] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [isSent, setIsSent] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const panelRef = useRef<HTMLDivElement>(null);

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (
                panelRef.current &&
                !panelRef.current.contains(e.target as Node)
            ) {
                setIsOpen(false);
            }
        };
        if (isOpen) document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [isOpen]);

    // Close on Escape
    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setIsOpen(false);
        };
        if (isOpen) window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, [isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    // Replace this string with the key you get from Web3Forms
                    access_key: "93b96ce3-4875-438d-a49c-c6d9e4f76b69", // <--- GET THIS AT https://web3forms.com/
                    name: formState.name,
                    email: formState.email,
                    message: formState.message,
                    subject: `New Portfolio Message from ${formState.name}`,
                    from_name: formState.name,
                }),
            });

            const result = await response.json();

            if (result.success) {
                setIsSent(true);
                setTimeout(() => {
                    setIsSent(false);
                    setFormState({ name: "", email: "", message: "" });
                    setIsOpen(false);
                }, 3000);
            } else {
                console.error("Error:", result);
                alert("Something went wrong. Please try again.");
            }
        } catch (error) {
            console.error("Submission error:", error);
            alert("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-40" ref={panelRef}>
            <AnimatePresence mode="wait">
                {!isOpen ? (
                    /* ── Floating Button ─────────────────────── */
                    <motion.button
                        key="btn"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{
                            scale: 1,
                            opacity: 1,
                            rotate: [0, 0, 5, -5, 4, -3, 0, 0],
                        }}
                        exit={{ scale: 0, opacity: 0 }}
                        transition={{
                            scale: { type: "spring", duration: 0.4, bounce: 0.25 },
                            opacity: { type: "spring", duration: 0.4, bounce: 0.25 },
                            rotate: {
                                duration: 1.4,
                                repeat: Infinity,
                                repeatDelay: 1.4,
                                ease: "easeInOut",
                            },
                        }}
                        onClick={() => setIsOpen(true)}
                        className="group flex items-center gap-2.5 bg-navy text-white pl-5 pr-6 h-12 rounded-full shadow-lg shadow-navy/25 hover:shadow-xl hover:shadow-navy/30"
                        style={{ willChange: "transform", transformOrigin: "center center" }}
                        aria-label="Contact me"
                    >
                        <Mail className="w-4 h-4" />
                        <span className="text-sm font-semibold tracking-wide uppercase">
                            Contact
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    </motion.button>
                ) : (
                    /* ── Expanded Panel ──────────────────────── */
                    <motion.div
                        key="panel"
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
                        className="w-[340px] bg-white rounded-2xl shadow-2xl shadow-black/15 border border-gray-100 overflow-hidden"
                    >
                        {/* Header */}
                        <div className="relative bg-navy px-6 py-5">
                            <button
                                onClick={() => setIsOpen(false)}
                                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/15 transition-colors"
                                aria-label="Close contact form"
                            >
                                <X className="w-4 h-4 text-white/80" />
                            </button>
                            <h3 className="text-white font-bold text-lg tracking-tight">
                                Get in touch
                            </h3>
                            <p className="text-white/60 text-xs mt-1 tracking-wide">
                                I&apos;ll get back to you as soon as possible.
                            </p>
                        </div>

                        {/* Form */}
                        <AnimatePresence mode="wait">
                            {!isSent ? (
                                <motion.form
                                    key="form"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    onSubmit={handleSubmit}
                                    className="p-6 space-y-4"
                                >
                                    <div>
                                        <label className="block text-[11px] font-semibold tracking-widest text-gray-400 uppercase mb-1.5">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formState.name}
                                            onChange={(e) =>
                                                setFormState((s) => ({
                                                    ...s,
                                                    name: e.target.value,
                                                }))
                                            }
                                            placeholder="Your name"
                                            className="w-full h-10 px-3 text-sm bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-navy focus:ring-1 focus:ring-navy/20 transition-all placeholder:text-gray-300"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-[11px] font-semibold tracking-widest text-gray-400 uppercase mb-1.5">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            value={formState.email}
                                            onChange={(e) =>
                                                setFormState((s) => ({
                                                    ...s,
                                                    email: e.target.value,
                                                }))
                                            }
                                            placeholder="you@example.com"
                                            className="w-full h-10 px-3 text-sm bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-navy focus:ring-1 focus:ring-navy/20 transition-all placeholder:text-gray-300"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-[11px] font-semibold tracking-widest text-gray-400 uppercase mb-1.5">
                                            Message
                                        </label>
                                        <textarea
                                            required
                                            rows={3}
                                            value={formState.message}
                                            onChange={(e) =>
                                                setFormState((s) => ({
                                                    ...s,
                                                    message: e.target.value,
                                                }))
                                            }
                                            placeholder="Tell me about your project or opportunity..."
                                            className="w-full px-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-navy focus:ring-1 focus:ring-navy/20 transition-all resize-none placeholder:text-gray-300"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full h-11 flex items-center justify-center gap-2 bg-navy text-white text-sm font-semibold uppercase tracking-wide rounded-lg hover:bg-navy-hover active:scale-[0.98] transition-all duration-200 disabled:opacity-70 disabled:cursor-wait"
                                    >
                                        {isSubmitting ? "Sending..." : "Send Message"}
                                        {!isSubmitting && <Send className="w-3.5 h-3.5" />}
                                    </button>
                                </motion.form>
                            ) : (
                                /* ── Success State ───────────── */
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="p-8 flex flex-col items-center justify-center text-center"
                                >
                                    <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center mb-4">
                                        <Send className="w-5 h-5 text-green-500" />
                                    </div>
                                    <p className="text-lg font-bold text-gray-900">
                                        Message Sent!
                                    </p>
                                    <p className="text-sm text-gray-500 mt-1">
                                        I&apos;ll get back to you soon.
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
