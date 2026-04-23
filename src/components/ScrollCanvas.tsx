"use client";

import { useEffect, useRef, useState, useCallback } from "react";

const TOTAL_FRAMES = 240;
const FRAME_PATH = "/frames/ezgif-frame-";

function getFrameSrc(index: number): string {
    const num = String(Math.min(Math.max(index, 1), TOTAL_FRAMES)).padStart(3, "0");
    return `${FRAME_PATH}${num}.jpg`;
}

interface ScrollCanvasProps {
    scrollContainerRef: React.RefObject<HTMLDivElement | null>;
}

export default function ScrollCanvas({ scrollContainerRef }: ScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const currentFrameRef = useRef(0);
    const rafRef = useRef<number>(0);
    const [loading, setLoading] = useState(true);
    const [loadProgress, setLoadProgress] = useState(0);

    // Preload all images
    useEffect(() => {
        let loaded = 0;
        const images: HTMLImageElement[] = new Array(TOTAL_FRAMES);

        const onLoad = () => {
            loaded++;
            setLoadProgress(Math.floor((loaded / TOTAL_FRAMES) * 100));
            if (loaded === TOTAL_FRAMES) {
                imagesRef.current = images;
                setLoading(false);
            }
        };

        for (let i = 0; i < TOTAL_FRAMES; i++) {
            const img = new Image();
            img.src = getFrameSrc(i + 1);
            img.onload = onLoad;
            img.onerror = onLoad;
            images[i] = img;
        }

        return () => {
            // Cleanup
            images.forEach((img) => {
                img.onload = null;
                img.onerror = null;
            });
        };
    }, []);

    // Draw frame on canvas with cover-fit (fill viewport, crop edges)
    const drawFrame = useCallback((frameIndex: number) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        const img = imagesRef.current[frameIndex];
        if (!canvas || !ctx || !img) return;

        const dpr = window.devicePixelRatio || 1;
        const vw = window.innerWidth;
        const vh = window.innerHeight;

        // Set canvas to viewport size * dpr for sharpness
        if (canvas.width !== vw * dpr || canvas.height !== vh * dpr) {
            canvas.width = vw * dpr;
            canvas.height = vh * dpr;
        }

        const imgW = img.naturalWidth;
        const imgH = img.naturalHeight;

        // Cover-fit: scale image to fill canvas, crop overflow
        const scale = Math.max((vw * dpr) / imgW, (vh * dpr) / imgH);
        const drawW = imgW * scale;
        const drawH = imgH * scale;
        const dx = (vw * dpr - drawW) / 2;
        const dy = (vh * dpr - drawH) / 2;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, dx, dy, drawW, drawH);
    }, []);

    // Scroll handler with RAF
    useEffect(() => {
        if (loading) return;

        // Draw first frame immediately
        drawFrame(0);

        const handleScroll = () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);

            rafRef.current = requestAnimationFrame(() => {
                const container = scrollContainerRef.current;
                if (!container) return;

                const rect = container.getBoundingClientRect();
                const containerTop = -rect.top;
                const containerHeight = container.offsetHeight - window.innerHeight;
                const progress = Math.max(0, Math.min(1, containerTop / containerHeight));
                const frameIndex = Math.min(
                    TOTAL_FRAMES - 1,
                    Math.floor(progress * (TOTAL_FRAMES - 1))
                );

                if (frameIndex !== currentFrameRef.current) {
                    currentFrameRef.current = frameIndex;
                    drawFrame(frameIndex);
                }
            });
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [loading, drawFrame, scrollContainerRef]);

    return (
        <div className="sticky top-0 w-screen h-screen flex items-center justify-center overflow-hidden">
            {/* Subtle radial glow */}
            <div className="product-glow" />

            {/* Canvas */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full z-[1]"
            />

            {/* Bottom-right gradient to mask Veo watermark */}
            <div
                className="absolute bottom-0 right-0 z-[2] pointer-events-none"
                style={{
                    width: "220px",
                    height: "120px",
                    background: "radial-gradient(ellipse at 100% 100%, #050505 0%, #050505 40%, transparent 80%)",
                }}
            />

            {/* Loading overlay */}
            {loading && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#050505]">
                    <div className="w-48 h-[2px] bg-white/[0.06] rounded-full overflow-hidden mb-4">
                        <div
                            className="h-full bg-gradient-to-r from-accent-blue to-accent-cyan rounded-full transition-all duration-200"
                            style={{ width: `${loadProgress}%` }}
                        />
                    </div>
                    <p className="text-[13px] text-white/40 tracking-widest uppercase">
                        Loading Experience — {loadProgress}%
                    </p>
                </div>
            )}
        </div>
    );
}
