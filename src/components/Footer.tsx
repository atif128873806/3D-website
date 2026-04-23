"use client";

import ScrollSection from "./ScrollSection";

export default function Footer() {
    return (
        <footer id="buy" className="relative z-20 bg-[#050505]">
            {/* Final CTA Block */}
            <div className="py-32 md:py-48">
                <div className="max-w-[1400px] mx-auto px-6 md:px-12 text-center">
                    <ScrollSection>
                        <p className="text-[13px] uppercase tracking-[0.2em] text-white/30 mb-6">
                            Available Now
                        </p>
                        <h2 className="text-5xl md:text-7xl font-bold tracking-tightest text-white/90 mb-4">
                            X1 Pro
                        </h2>
                        <p className="text-xl md:text-2xl font-light text-white/40 mb-12 max-w-md mx-auto">
                            Starting at $2,499
                        </p>
                        <div className="flex items-center justify-center gap-4">
                            <a
                                href="#"
                                className="px-10 py-4 rounded-full text-[15px] font-medium bg-white text-black hover:bg-white/90 transition-all duration-300"
                            >
                                Buy Now
                            </a>
                            <a
                                href="#specs"
                                className="px-10 py-4 rounded-full text-[15px] font-medium border border-white/[0.15] text-white/60 hover:text-white hover:border-white/30 transition-all duration-300"
                            >
                                Compare Models
                            </a>
                        </div>
                    </ScrollSection>
                </div>
            </div>

            {/* Divider */}
            <div className="divider-gradient max-w-[1400px] mx-auto" />

            {/* Footer Bottom */}
            <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-[12px] text-white/25">
                    © 2026 X1 Pro. All rights reserved.
                </p>
                <div className="flex items-center gap-6">
                    {["Privacy", "Terms", "Legal", "Sitemap"].map((link) => (
                        <a
                            key={link}
                            href="#"
                            className="text-[12px] text-white/25 hover:text-white/50 transition-colors duration-300"
                        >
                            {link}
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
}
