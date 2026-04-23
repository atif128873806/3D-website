"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const navLinks = [
    { label: "Overview", href: "#overview" },
    { label: "Performance", href: "#performance" },
    { label: "Design", href: "#design" },
    { label: "Battery", href: "#battery" },
    { label: "Specs", href: "#specs" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "nav-glass" : "nav-transparent"
                }`}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
            <div className="max-w-[1400px] mx-auto px-6 h-12 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <span className="text-[15px] font-semibold tracking-tight text-white/90">
                        X1 Pro
                    </span>
                </div>

                {/* Center Links */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="text-[13px] text-white/50 hover:text-white/90 transition-colors duration-300 tracking-wide"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* CTA */}
                <a
                    href="#buy"
                    className="text-[13px] font-medium px-5 py-1.5 rounded-full bg-white/[0.08] text-white/90 hover:bg-white/[0.14] transition-all duration-300 border border-white/[0.06]"
                >
                    Buy Now
                </a>
            </div>
        </motion.nav>
    );
}
