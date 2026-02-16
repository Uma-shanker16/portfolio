"use client";

import { motion } from "framer-motion";

const links = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Work", href: "#work" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="fixed top-6 right-6 z-50 mix-blend-difference"
        >
            <ul className="flex flex-col items-end gap-2 md:flex-row md:gap-8">
                {links.map((link) => (
                    <li key={link.name}>
                        <a
                            href={link.href}
                            onClick={(e) => handleScroll(e, link.href)}
                            className="text-white/80 hover:text-white text-sm uppercase tracking-widest font-medium transition-colors cursor-pointer"
                        >
                            {link.name}
                        </a>
                    </li>
                ))}
            </ul>
        </motion.nav>
    );
}
