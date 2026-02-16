"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <section className="min-h-screen flex items-center justify-center bg-neutral-950 py-24 px-4 md:px-12 relative z-20">
            <div className="max-w-4xl mx-auto text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-bold mb-12 text-white tracking-tight"
                >
                    About Me
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-lg md:text-2xl text-neutral-300 leading-relaxed space-y-8"
                >
                    <p>
                        I work at the intersection of data, business intelligence, and applied AI. My experience centers on building end-to-end analytics systems from data pipelines and warehouse design to dashboards, forecasting models, and automated insight delivery. Over the last several years, I’ve helped finance and healthcare teams turn fragmented, complex data into clear decision support that improves both daily operations and long-term planning.
                    </p>
                    <p>
                        Most of my work spans three connected layers: building strong data foundations through ETL, warehousing, SQL, and cloud architecture; delivering analytics through Power BI, Tableau, and KPI-driven reporting; and adding an intelligence layer with forecasting, NLP, and generative AI applied to real business workflows. This approach ensures analytics are not just accurate, but usable and actionable.
                    </p>
                    <p>
                        My focus now is on advancing AI-augmented analytics combining BI, automation, and predictive techniques to move beyond static dashboards into proactive insight systems. The goal is simple: build analytics that don’t just explain what happened, but help teams decide what to do next.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
