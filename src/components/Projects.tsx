"use client";

import { motion } from "framer-motion";

const projects = [
    {
        title: "Airline Data Challenge",
        description: "Comprehensive analysis of airline data to identify trends and optimize operations.",
        tags: ["Python", "Pandas", "Matplotlib"],
        link: "https://github.com/Uma-shanker16/Airline-Data-Challenge",
        image: "/projects/airline-project.png"
    },
    {
        title: "Electric Vehicle Analysis",
        description: "In-depth insights into EV adoption patterns and market growth trends.",
        tags: ["Python", "Seaborn", "Plotly"],
        link: "https://github.com/Uma-shanker16/ELECTRIC-VEHICLE-DATA-ANALYSIS",
        image: "/projects/ev-adoption.png"
    },
    {
        title: "Supply Chain Management",
        description: "Data-driven strategies for optimizing inventory and supply chain efficiency.",
        tags: ["SQL", "Tableau", "Python"],
        link: "https://github.com/Uma-shanker16/Supply-Chain-Inventory-Management-Analysis",
        image: "/projects/supply-chain.png"
    }
];

export default function Projects() {
    return (
        <section className="min-h-screen bg-neutral-950 py-24 px-4 md:px-12 relative z-20">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl font-bold mb-16 text-white"
                >
                    Selected Work
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <motion.a
                            key={index}
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 overflow-hidden block"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10 h-48 bg-neutral-900/50 rounded-xl mb-4 overflow-hidden border border-white/5">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            <h3 className="text-xl font-semibold text-white mb-2 relative z-10 group-hover:text-blue-200 transition-colors">
                                {project.title}
                            </h3>
                            <p className="text-neutral-400 text-sm mb-4 relative z-10 line-clamp-3">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 relative z-10">
                                {project.tags.map((tag) => (
                                    <span key={tag} className="px-2 py-1 text-[10px] font-medium rounded-full bg-white/10 text-neutral-300 border border-white/5">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.a>
                    ))}
                </div>

                <div className="flex justify-center mt-12">
                    <button className="px-6 py-2 border border-white/20 rounded-full text-neutral-300 hover:bg-white/5 transition-colors">
                        <a href="https://github.com/Uma-shanker16?tab=repositories" target="_blank" rel="noopener noreferrer">
                            More Projects
                        </a>
                    </button>
                </div>
            </div>
        </section>
    );
}
