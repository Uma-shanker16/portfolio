"use client";

import { motion } from "framer-motion";

const certs = [
    {
        title: "Generative AI for Data Analysts",
        issuer: "IBM",
        date: "2026",
        link: "https://coursera.org/share/30da102356fbdac4f0f0655266f92f83"
    },
    {
        title: "Google AI Essentials",
        issuer: "Google",
        date: "2026",
        link: "https://coursera.org/share/e019b009e7845f6d0878f4c459b5f14c"
    },
    {
        title: "Data Warehouse Concepts, Design, and Data Integration",
        issuer: "University of Colorado System",
        date: "2026",
        link: "https://coursera.org/share/2f4cd18e9420a4cc1967406137847fef"
    },
    {
        title: "AI Foundations for Everyone",
        issuer: "IBM",
        date: "2026",
        link: "https://coursera.org/share/1a4bcbec9922d0013e6e1b998e8cdea7"
    }
];

export default function Certifications() {
    return (
        <section className="min-h-[50vh] bg-neutral-950 py-24 px-4 md:px-12 relative z-20">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold mb-16 text-white text-center"
                >
                    Certifications
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {certs.slice(0, 4).map((cert, index) => (
                        <motion.a
                            key={index}
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="p-6 rounded-xl bg-white/5 border border-white/10 hover:border-white/30 transition-all hover:-translate-y-1 block"
                        >
                            <h3 className="text-xl font-semibold text-white mb-2">{cert.title}</h3>
                            <div className="text-neutral-400 text-sm mb-1">{cert.issuer}</div>
                            <div className="text-neutral-600 text-xs font-mono">{cert.date}</div>
                        </motion.a>
                    ))}
                </div>

                <div className="flex justify-center mt-12">
                    <button className="px-6 py-2 border border-white/20 rounded-full text-neutral-300 hover:bg-white/5 transition-colors">
                        <a href="https://www.linkedin.com/in/uma-shanker-chintha/details/certifications/" target="_blank" rel="noopener noreferrer">
                            More Certifications
                        </a>
                    </button>
                </div>
            </div>
        </section>
    );
}
