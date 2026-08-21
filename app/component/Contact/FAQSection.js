"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiGrid } from "react-icons/fi";
import FadeIn from "../Animation/FadeIn";

const faqs = [
    {
        question: "What technologies do you use?",
        answer:
            "I primarily work with PHP, Laravel, JavaScript, React, HTML, CSS, Tailwind CSS, MySQL, and Git for web development. I am also currently expanding my knowledge of Next.js, TypeScript, Node.js, Python, and MongoDB. I continuously learn and explore new technologies through personal and academic projects to strengthen my skills and stay familiar with modern development practices.",
    },
    {
        question: "What kind of web applications can you build?",
        answer:
            "I can develop responsive web applications, portfolio websites, management systems, e-commerce applications, and other database-driven applications. My experience includes both frontend development with React and backend development using PHP and Laravel.",
    },
    {
        question: "Are you a frontend or backend developer?",
        answer:
            "I am interested in both frontend and backend development. My current experience includes frontend development with HTML, CSS, JavaScript, React, and Tailwind CSS, as well as backend development with PHP, Laravel, and MySQL.",
    },
    {
        question: "Are you still learning new technologies?",
        answer:
            "Yes. I continuously expand my skills by learning new technologies and applying them through personal projects. Currently, I am focusing more on Next.js, TypeScript, Node.js, Python, and MongoDB while continuing to strengthen my existing web development skills.",
    },
    {
        question: "How do you approach learning a new technology?",
        answer:
            "I usually start by understanding the fundamentals, then apply the technology through small projects before using it in larger applications. Building real projects helps me understand how the technology works in practical development scenarios.",
    },
];

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState(0);

    const toggle = (idx) => {
        setOpenIndex((prev) => (prev === idx ? -1 : idx));
    };

    return (
        <div className="grid grid-cols-1 gap-10 pt-8 md:grid-cols-2 md:pt-14">
            {/* Left column */}
            <div className="flex flex-col justify-center">
                <FadeIn>
                    <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-indigo-50 px-4 py-2 dark:bg-indigo-500/10">
                        <span className="flex h-5 w-5 items-center justify-center rounded-sm bg-indigo-500 text-white">
                            <FiGrid className="h-3 w-3" />
                        </span>
                        <span className="text-sm font-medium text-indigo-500 dark:text-indigo-400">
                            Frequently asked questions
                        </span>
                    </div>
                </FadeIn>
                <FadeIn>
                    <h2 className="text-5xl font-semibold leading-tight text-gray-900 md:text-[54px] dark:text-white">
                        Frequently asked
                        <br />
                        <span className="text-indigo-500 dark:text-indigo-400">questions</span>
                    </h2>
                </FadeIn>

                <FadeIn>
                    <p className="mt-5 max-w-sm text-base leading-relaxed text-gray-500 dark:text-neutral-400">
                        A quick look at how I work, what I build, and where my skills
                        are headed next.
                    </p>
                </FadeIn>
            </div>

            {/* Right column: accordion */}
            <div className="flex flex-col gap-3">
                {faqs.map((faq, idx) => {
                    const isOpen = openIndex === idx;
                    return (
                        <FadeIn key={idx}>
                            <div
                                className="rounded-2xl border-2 border-gray-300 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] dark:border-neutral-800 dark:bg-neutral-900 dark:shadow-none"
                            >
                                <button
                                    onClick={() => toggle(idx)}
                                    className="flex w-full items-center justify-between gap-4 text-left"
                                    aria-expanded={isOpen}
                                >
                                    <span
                                        className={`text-lg font-medium ${isOpen
                                            ? "text-gray-900 dark:text-white"
                                            : "text-gray-500 dark:text-neutral-400"
                                            }`}
                                    >
                                        {faq.question}
                                    </span>
                                    <span
                                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${isOpen
                                            ? "bg-indigo-500 text-white"
                                            : "bg-indigo-50 text-indigo-400 dark:bg-indigo-500/10 dark:text-indigo-400"
                                            }`}
                                    >
                                        <motion.span
                                            animate={{ rotate: isOpen ? 180 : 0 }}
                                            transition={{ duration: 0.25, ease: "easeInOut" }}
                                            className="flex"
                                        >
                                            <FiChevronDown className="h-5 w-5" />
                                        </motion.span>
                                    </span>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            key="content"
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                            className="overflow-hidden"
                                        >
                                            <p className="pt-4 text-base leading-relaxed text-gray-400 dark:text-neutral-500">
                                                {faq.answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </FadeIn>
                    );
                })}
            </div>
        </div>
    );
}