"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Linkedin, Instagram, Twitter } from "lucide-react";
import { clsx } from "clsx";
import { ScrambleText } from "@/components/ui/ScrambleText";

export function Navbar() {
    const pathname = usePathname();

    const links = [
        { href: "/", label: "Home" },
        { href: "/resume", label: "Resume" },
        { href: "/projects", label: "Projects" }, // Mapped from projects-1 to projects for cleaner URL, will handle rewrite or page location
    ];

    /* Note: Live site uses /projects-1, mimicking that or sticking to logical /projects. 
       Plan said /projects/page.tsx, so mapping to /projects. */

    return (
        <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
            <div className="container mx-auto px-6 md:px-12 h-20 md:h-24 flex items-center justify-between">

                {/* Mobile: Hamburger would go here, but implementing Desktop first per screenshot fidelity */}

                {/* Navigation Links */}
                <nav className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={clsx(
                                "text-sm font-medium uppercase tracking-widest hover:text-secondary transition-colors pb-1 border-b-2",
                                pathname === link.href ? "border-black text-black" : "border-transparent text-gray-500"
                            )}
                        >
                            <ScrambleText
                                text={link.label}
                                trigger="both"
                                duration={750}
                                hoverDuration={500}
                            />
                        </Link>
                    ))}
                </nav>

                {/* Brand / Logo */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <Link href="/" className="text-xl md:text-2xl font-bold tracking-tight text-secondary">
                        <ScrambleText
                            text="AKRAM AIT-DARHEM"
                            trigger="load"
                            duration={750}
                        />
                    </Link>
                </div>

                {/* Social Icons */}
                <div className="hidden md:flex items-center gap-6">
                    <Link href="https://linkedin.com" target="_blank" className="text-secondary hover:scale-110 transition-transform">
                        <Linkedin size={20} />
                    </Link>
                    <Link href="https://instagram.com" target="_blank" className="text-secondary hover:scale-110 transition-transform">
                        <Instagram size={20} />
                    </Link>
                    <Link href="https://twitter.com" target="_blank" className="text-secondary hover:scale-110 transition-transform">
                        <Twitter size={20} />
                    </Link>
                </div>
            </div>
        </header>
    );
}
