"use client";

import { motion } from "framer-motion";

export default function Contact() {
    return (
        <section className="min-h-[50vh] flex flex-col justify-center items-center bg-neutral-950 py-24 px-4 relative z-20">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-bold mb-8 text-white text-center"
            >
                Let's Work Together
            </motion.h2>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-neutral-400 text-lg md:text-xl max-w-2xl text-center mb-12"
            >
                I’m open to full-time roles in data, BI, and applied AI. If you’re working on something that needs strong analytics and decision-focused insights, let’s connect.
            </motion.p>

            <motion.a
                href="mailto:umausa12@gmail.com"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3 }}
                viewport={{ once: true }}
                className="px-8 py-4 bg-white text-black font-semibold rounded-full text-lg hover:bg-neutral-200 transition-colors"
            >
                Get in Touch
            </motion.a>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="flex gap-6 mt-12"
            >
                <a href="https://www.linkedin.com/in/uma-shanker-chintha/" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white transition-colors">
                    LinkedIn
                </a>
                <a href="https://github.com/Uma-shanker16" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white transition-colors">
                    GitHub
                </a>
            </motion.div>

            <footer className="absolute bottom-8 text-neutral-600 text-sm">
                © {new Date().getFullYear()} Uma Shanker Chintha. All rights reserved.
            </footer>
        </section>
    );
}
