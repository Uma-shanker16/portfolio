"use client";

import { MotionValue, useTransform, motion } from "framer-motion";

export default function Overlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    const y1 = useTransform(scrollYProgress, [0, 0.25], [50, -50]);
    const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.25], [0, 1, 0]);

    const y2 = useTransform(scrollYProgress, [0.35, 0.6], [50, -50]);
    const opacity2 = useTransform(scrollYProgress, [0.35, 0.5, 0.6], [0, 1, 0]);

    const y3 = useTransform(scrollYProgress, [0.7, 0.95], [50, -50]);
    const opacity3 = useTransform(scrollYProgress, [0.7, 0.85, 0.95], [0, 1, 0]);

    return (
        <div className="absolute inset-0 z-10 pointers-events-none flex flex-col justify-between h-full">
            {/* Container is 500vh tall, but we want elements fixed relative to viewport? 
          No, if we want them to scroll WITH the page but parallax, they should be absolute.
          If we want them FIXED and fading in/out, they should be sticky or fixed.
          User said: "Text elements should fade in/out ... with parallax speed".
          This usually implies they move slightly as they scroll.
      */}

            {/* Section 1 */}
            <motion.div
                style={{ y: y1, opacity: opacity1 }}
                className="fixed top-1/2 left-0 w-full text-center -translate-y-1/2"
            >
                <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white">
                    Uma Shanker Chintha.<br />
                    <span className="text-neutral-400">Data/Business Analyst.</span>
                </h1>
            </motion.div>

            {/* Section 2 */}
            <motion.div
                style={{ y: y2, opacity: opacity2 }}
                className="fixed top-1/2 left-10 md:left-24 max-w-2xl -translate-y-1/2"
            >
                <h2 className="text-4xl md:text-6xl font-semibold text-white">
                    I help organizations make smarter decisions by building analytics, BI, and AI-driven data systems.
                </h2>
            </motion.div>

            {/* Section 3 */}
            <motion.div
                style={{ y: y3, opacity: opacity3 }}
                className="fixed top-1/2 right-10 md:right-24 max-w-2xl text-right -translate-y-1/2"
            >
                <h2 className="text-4xl md:text-6xl font-semibold text-white">
                    I bridge data engineering, BI, and AI to create systems that drive real business decisions.
                </h2>
            </motion.div>
        </div>
    );
}
