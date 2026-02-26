import Link from "next/link";
import { Linkedin, Instagram, Twitter } from "lucide-react";

export function Footer() {
    return (
        <footer className="w-full py-8 md:py-12 border-t border-gray-100 bg-white">
            <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-sm text-gray-500 font-medium">
                    &copy; {new Date().getFullYear()} Akram Ait-Darhem. All rights reserved.
                </div>

                <div className="flex items-center gap-6">
                    <Link
                        href="https://linkedin.com"
                        target="_blank"
                        className="text-secondary hover:text-secondary-hover hover:scale-110 transition-transform"
                    >
                        <Linkedin size={20} />
                    </Link>
                    <Link
                        href="https://instagram.com"
                        target="_blank"
                        className="text-secondary hover:text-secondary-hover hover:scale-110 transition-transform"
                    >
                        <Instagram size={20} />
                    </Link>
                    <Link
                        href="https://twitter.com"
                        target="_blank"
                        className="text-secondary hover:text-secondary-hover hover:scale-110 transition-transform"
                    >
                        <Twitter size={20} />
                    </Link>
                </div>
            </div>
        </footer>
    );
}
