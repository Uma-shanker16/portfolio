"use client";

import { motion } from "framer-motion";

const experiences = [
    {
        role: "Data Analyst",
        company: "Fidelity Investments",
        period: "2024 - Present",
        description: "Building enterprise analytics, financial reporting, and AI-augmented insight systems to support investment, risk, and operational decision-making.",
    },
    {
        role: "Data Analyst",
        company: "Omega",
        period: "2020 - 2023",
        description: "Developed healthcare analytics dashboards, ETL pipelines, and reporting solutions to improve clinical performance, claims analysis, and operational visibility.",
    },
];

export default function Experience() {
    return (
        <section className="min-h-screen bg-neutral-950 py-24 px-4 md:px-12 relative z-20">
            <div className="max-w-5xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold mb-16 text-white"
                >
                    My Experience
                </motion.h2>

                <div className="space-y-12 border-l border-neutral-800 ml-3 md:ml-0 md:pl-0">
                    {experiences.slice(0, 2).map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="relative pl-8 md:pl-12"
                        >
                            <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />

                            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2">
                                <h3 className="text-2xl font-semibold text-white">{exp.role}</h3>
                                <span className="text-neutral-500 font-mono text-sm">{exp.period}</span>
                            </div>

                            <div className="text-lg text-blue-200 mb-4">{exp.company}</div>

                            <p className="text-neutral-400 max-w-2xl leading-relaxed">
                                {exp.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
