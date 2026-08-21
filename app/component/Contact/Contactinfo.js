"use client";

import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin } from "react-icons/fi";

const contactItems = [
    {
        icon: FiMail,
        label: "Email",
        value: "franklinchang0129@gmail.com",
        href: "mailto:franklinchang0129@gmail.com",
    },
    {
        icon: FiPhone,
        label: "Phone",
        value: "081268148800",
        href: "tel:081268148800",
    },
    {
        icon: FiMapPin,
        label: "Location",
        value: "Kepulauan Riau, Indonesia",
        href: "https://maps.google.com/?q=Pekanbaru,Indonesia",
    },
    {
        icon: FiGithub,
        label: "GitHub",
        value: "github.com/FranklinChang08",
        href: "https://github.com/FranklinChang08",
    },
    {
        icon: FiLinkedin,
        label: "LinkedIn",
        value: "linkedin.com/in/franklinsebastianfelix",
        href: "https://www.linkedin.com/in/franklinsebastianfelix",
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.15,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
};

export default function ContactInfo() {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={containerVariants}
            className="flex flex-col font-poppins"
        >
            <motion.span
                variants={itemVariants}
                className="text-sm font-semibold uppercase tracking-widest text-primary"
            >
                Let&apos;s Build Something
            </motion.span>

            <motion.h1
                variants={itemVariants}
                className="uppercase mt-4 text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl"
            >
                Get In Touch
            </motion.h1>

            <motion.p
                variants={itemVariants}
                className="mt-6 w-full text-base leading-relaxed text-gray-600 dark:text-gray-400"
            >
                Whether you&apos;re looking to collaborate on a freelance project, offer an
                internship opportunity, or discuss a software development idea, I&apos;d
                love to hear from you. Fill out the form or reach out directly using
                any of the details below.
            </motion.p>

            <div className="mt-10 flex flex-col gap-4">
                {contactItems.map((item) => {
                    const Icon = item.icon;
                    return (
                        <motion.a
                            key={item.label}
                            href={item.href}
                            target={item.href.startsWith("http") ? "_blank" : undefined}
                            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            variants={itemVariants}
                            whileHover={{ y: -3 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className="group flex items-center gap-4 rounded-xl border-2 border-gray-300 bg-white p-4 shadow-sm transition-colors duration-300 hover:border-primary/40 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:backdrop-blur-sm dark:hover:border-primary/40"
                        >
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white dark:bg-primary/10 dark:text-primary dark:group-hover:bg-primary dark:group-hover:text-white">
                                <Icon className="h-5 w-5" aria-hidden="true" />
                            </span>
                            <span className="flex flex-col">
                                <span className="text-sm font-montserrat font-bold uppercase tracking-wide text-black dark:text-white">
                                    {item.label}
                                </span>
                                <span className="text-sm font-medium text-gray-900 dark:text-white">
                                    {item.value}
                                </span>
                            </span>
                        </motion.a>
                    );
                })}
            </div>
        </motion.div>
    );
}