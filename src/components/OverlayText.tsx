"use client";

import { useEffect, useState } from "react";


interface OverlayTextProps {
    scrollContainerRef: React.RefObject<HTMLDivElement | null>;
}

interface Phase {
    id: string;
    startPct: number;
    endPct: number;
    fadeInEnd: number;
    fadeOutStart: number;
    align: "center" | "left" | "right";
    headline: string;
    subheadline?: string;
    lines: string[];
}

const phases: Phase[] = [
    {
        id: "hero",
        startPct: 0,
        endPct: 0.15,
        fadeInEnd: 0.03,
        fadeOutStart: 0.11,
        align: "center",
        headline: "X1 Pro",
        subheadline: "Power, refined.",
        lines: ["Built for creators, engineered for speed."],
    },
    {
        id: "design",
        startPct: 0.15,
        endPct: 0.40,
        fadeInEnd: 0.20,
        fadeOutStart: 0.35,
        align: "left",
        headline: "Precision-crafted design.",
        lines: [
            "CNC-machined aluminum body for strength and elegance.",
            "Engineered for durability, designed for perfection.",
        ],
    },
    {
        id: "performance",
        startPct: 0.40,
        endPct: 0.65,
        fadeInEnd: 0.45,
        fadeOutStart: 0.60,
        align: "right",
        headline: "Uncompromising performance.",
        lines: [
            "Next-gen processors deliver extreme speed.",
            "Seamless multitasking, zero compromise.",
            "Built to handle everything — from code to creation.",
        ],
    },
    {
        id: "cooling",
        startPct: 0.65,
        endPct: 0.85,
        fadeInEnd: 0.70,
        fadeOutStart: 0.80,
        align: "left",
        headline: "Cool under pressure.",
        lines: [
            "Advanced thermal architecture keeps performance consistent.",
            "All-day battery designed for uninterrupted work.",
        ],
    },
    {
        id: "cta",
        startPct: 0.85,
        endPct: 1.0,
        fadeInEnd: 0.90,
        fadeOutStart: 1.0,
        align: "center",
        headline: "Power meets precision.",
        subheadline: "Designed for those who demand more.",
        lines: [],
    },
];

function getOpacity(progress: number, phase: Phase): number {
    if (progress < phase.startPct || progress > phase.endPct) return 0;

    // Fade in
    if (progress < phase.fadeInEnd) {
        return (progress - phase.startPct) / (phase.fadeInEnd - phase.startPct);
    }
    // Fade out
    if (progress > phase.fadeOutStart) {
        return 1 - (progress - phase.fadeOutStart) / (phase.endPct - phase.fadeOutStart);
    }
    return 1;
}

export default function OverlayText({ scrollContainerRef }: OverlayTextProps) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let raf = 0;
        const handleScroll = () => {
            if (raf) cancelAnimationFrame(raf);
            raf = requestAnimationFrame(() => {
                const container = scrollContainerRef.current;
                if (!container) return;
                const rect = container.getBoundingClientRect();
                const containerTop = -rect.top;
                const containerHeight = container.offsetHeight - window.innerHeight;
                const p = Math.max(0, Math.min(1, containerTop / containerHeight));
                setProgress(p);
            });
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => {
            window.removeEventListener("scroll", handleScroll);
            if (raf) cancelAnimationFrame(raf);
        };
    }, [scrollContainerRef]);

    return (
        <div className="fixed inset-0 z-10 pointer-events-none">
            <div className="relative w-full h-full max-w-[1400px] mx-auto px-6 md:px-12">
                {phases.map((phase) => {
                    const opacity = getOpacity(progress, phase);
                    if (opacity <= 0) return null;

                    const translateY = 20 * (1 - opacity);

                    let posClass = "items-center justify-center text-center";
                    if (phase.align === "left") posClass = "items-start justify-center text-left";
                    if (phase.align === "right") posClass = "items-end justify-center text-right";

                    return (
                        <div
                            key={phase.id}
                            className={`absolute inset-0 flex flex-col ${posClass} px-6 md:px-12`}
                            style={{
                                opacity,
                                transform: `translateY(${translateY}px)`,
                                transition: "opacity 0.1s ease-out, transform 0.1s ease-out",
                            }}
                        >
                            <div className={`max-w-xl ${phase.align === "right" ? "ml-auto" : phase.align === "left" ? "mr-auto" : "mx-auto"}`}>
                                <h2
                                    className={`font-bold tracking-tightest leading-[1.05] mb-3 ${phase.id === "hero" ? "text-5xl md:text-7xl lg:text-8xl" : "text-3xl md:text-5xl lg:text-6xl"
                                        }`}
                                    style={{ color: "rgba(255,255,255,0.9)" }}
                                >
                                    {phase.headline}
                                </h2>

                                {phase.subheadline && (
                                    <p
                                        className={`font-light tracking-tight mb-6 ${phase.id === "hero" ? "text-xl md:text-2xl" : "text-lg md:text-xl"
                                            }`}
                                        style={{ color: "rgba(255,255,255,0.5)" }}
                                    >
                                        {phase.subheadline}
                                    </p>
                                )}

                                {phase.lines.map((line, i) => (
                                    <p
                                        key={i}
                                        className="text-[15px] md:text-[17px] leading-relaxed mb-2"
                                        style={{
                                            color: "rgba(255,255,255,0.45)",
                                            opacity: Math.min(1, opacity * 1.5 - i * 0.15),
                                        }}
                                    >
                                        {line}
                                    </p>
                                ))}

                                {/* CTA buttons for final phase */}
                                {phase.id === "cta" && (
                                    <div className="flex items-center gap-4 mt-8 justify-center pointer-events-auto">
                                        <a
                                            href="#buy"
                                            className="px-8 py-3 rounded-full text-[14px] font-medium bg-white text-black hover:bg-white/90 transition-all duration-300"
                                        >
                                            Buy Now
                                        </a>
                                        <a
                                            href="#specs"
                                            className="px-8 py-3 rounded-full text-[14px] font-medium border border-white/[0.15] text-white/70 hover:text-white hover:border-white/30 transition-all duration-300"
                                        >
                                            Explore Specs
                                        </a>
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
