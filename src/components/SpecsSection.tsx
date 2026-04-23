"use client";

import ScrollSection from "./ScrollSection";

const specs = [
    {
        label: "Display",
        value: '16" Liquid Retina XDR',
        detail: "3456 × 2234, 120Hz ProMotion",
    },
    {
        label: "Processor",
        value: "X1 Ultra Chip",
        detail: "14-core CPU, 30-core GPU",
    },
    {
        label: "Memory",
        value: "Up to 128GB",
        detail: "Unified LPDDR5X",
    },
    {
        label: "Storage",
        value: "Up to 8TB SSD",
        detail: "7.4GB/s sequential read",
    },
    {
        label: "Battery",
        value: "22 Hours",
        detail: "100Wh lithium-polymer",
    },
    {
        label: "Weight",
        value: "1.61 kg",
        detail: "CNC aluminum unibody",
    },
];

export default function SpecsSection() {
    return (
        <section id="specs" className="relative z-20 bg-[#050505] py-32 md:py-48">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12">
                <ScrollSection>
                    <p className="text-[13px] uppercase tracking-[0.2em] text-white/30 mb-4">
                        Technical Specifications
                    </p>
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tightest text-white/90 mb-4">
                        Every detail, <br />
                        <span className="text-gradient">engineered.</span>
                    </h2>
                    <p className="text-[17px] text-white/40 max-w-lg mb-20">
                        Built with the precision of a timepiece and the power of a workstation.
                    </p>
                </ScrollSection>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {specs.map((spec, i) => (
                        <ScrollSection key={spec.label} delay={i * 0.08}>
                            <div className="spec-card rounded-2xl p-8">
                                <p className="text-[12px] uppercase tracking-[0.15em] text-white/30 mb-3">
                                    {spec.label}
                                </p>
                                <p className="text-2xl md:text-3xl font-semibold tracking-tight text-white/90 mb-2">
                                    {spec.value}
                                </p>
                                <p className="text-[14px] text-white/40">
                                    {spec.detail}
                                </p>
                            </div>
                        </ScrollSection>
                    ))}
                </div>
            </div>
        </section>
    );
}
