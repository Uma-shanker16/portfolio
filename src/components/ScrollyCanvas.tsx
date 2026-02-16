"use client";

import { useScroll, useMotionValueEvent, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function ScrollyCanvas({ numFrames = 90, scrollYProgress }: { numFrames?: number, scrollYProgress: any }) { // Using any for MotionValue<number> to avoid import complexity if not strict, but better to import types.
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loading, setLoading] = useState(true);

    // useScroll removed, use prop


    const currentIndex = useTransform(scrollYProgress, [0, 1], [0, numFrames - 1]);

    useEffect(() => {
        const loadImages = async () => {
            const promises = [];
            for (let i = 0; i < numFrames; i++) {
                const paddedIndex = i.toString().padStart(3, "0");
                const img = new Image();
                img.src = `/sequence/${paddedIndex}.png`;
                promises.push(
                    new Promise<HTMLImageElement>((resolve) => {
                        img.onload = () => resolve(img);
                        img.onerror = () => {
                            console.error(`Failed to load image index ${i}`);
                            resolve(img); // Resolve anyway to avoid hanging
                        };
                    })
                );
            }

            const loaded = await Promise.all(promises);
            setImages(loaded);
            setLoading(false);
        };

        loadImages();
    }, [numFrames]);

    const render = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || images.length === 0) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[index];
        if (!img) return;

        // Ensure canvas matches window size
        if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        // Calculate aspect ratio for "cover" effect
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;

        let drawWidth = canvas.width;
        let drawHeight = canvas.height;
        let offsetX = 0;
        let offsetY = 0;

        if (canvasRatio > imgRatio) {
            // Canvas is wider than image -> fit to width, crop height
            drawHeight = canvas.width / imgRatio;
            offsetY = (canvas.height - drawHeight) / 2;
        } else {
            // Canvas is taller than image -> fit to height, crop width
            drawWidth = canvas.height * imgRatio;
            offsetX = (canvas.width - drawWidth) / 2;
        }

        // Fill background to prevent artifacts
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    useMotionValueEvent(currentIndex, "change", (latest) => {
        render(Math.round(latest));
    });

    // Initial render
    useEffect(() => {
        if (!loading && images.length > 0) {
            render(0);
            const handleResize = () => render(Math.round(currentIndex.get() || 0));
            window.addEventListener("resize", handleResize);
            return () => window.removeEventListener("resize", handleResize);
        }
    }, [loading, images]);

    return (
        <div className="sticky top-0 h-screen w-full overflow-hidden">
            {loading && (
                <div className="absolute inset-0 flex items-center justify-center text-white bg-black z-50">
                    <div className="animate-pulse">Loading Experience...</div>
                </div>
            )}
            <canvas ref={canvasRef} className="block w-full h-full" />
        </div>
    );
}
