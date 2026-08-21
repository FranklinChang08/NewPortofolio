"use client"

import React, { useEffect, useRef, useState } from "react";
import FadeIn from "../Animation/FadeIn";
export default function ExperienceLayout() {

    const experiences = [
        {
            year: "2025",
            title: "SMK Multistudi High School",
            org: "Vocational High School",
            desc: "Graduated with a focus on Software Development, gaining a strong foundation in programming, web development, databases, UI/UX design, and software engineering through academic projects and practical assignments.",
        },
        {
            year: "2024 - 2025",
            title: "Web Developer Intern",
            org: "PT Pundi Mas Berjaya",
            desc: "Worked on several web development projects, contributing to both frontend and backend features. Collaborated with the development team using Git for version control while improving problem-solving, debugging, and teamwork skills in a professional environment.",
        },
        {
            year: "2025 - Present",
            title: "Batam State Polytechnic",
            org: "Associate Degree in Informatics Engineering",
            desc: "Currently pursuing an Associate Degree in Informatics Engineering, focusing on software development, web technologies, databases, and computer networking. Continuously expanding my skills through academic coursework, personal projects, and modern web technologies such as React, Next.js, Laravel, and Tailwind CSS.",
        },
    ];

    function useInView(options = { threshold: 0.3 }) {
        const ref = useRef(null);
        const [inView, setInView] = useState(false);

        useEffect(() => {
            const el = ref.current;
            if (!el) return;

            const observer = new IntersectionObserver(([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.unobserve(el);
                }
            }, options);

            observer.observe(el);
            return () => observer.disconnect();
        }, [options]);

        return [ref, inView];
    }

    function ExperienceCheckpoint({ item, index }) {
        const [ref, inView] = useInView();
        const isLeft = index % 2 === 0; // genap (0, 2, 4...) = kiri, ganjil = kanan
        const number = String(index + 1).padStart(2, "0");

        return (
            <div
                ref={ref}
                className="relative w-full flex items-center last:mb-0"
            >
                {/* Titik checkpoint di tengah: ring pulse saat masuk viewport */}
                <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
                    <span
                        className={`absolute w-4 h-4 rounded-full bg-indigo-500/40 transition-all duration-700 ${inView ? "scale-[2.4] opacity-0" : "scale-100 opacity-0"
                            }`}
                    />
                    <span
                        className={`relative block w-4 h-4 rounded-full border-2 transition-all duration-500 ${inView
                            ? "scale-100 border-indigo-400 bg-indigo-500 shadow-[0_0_12px_2px_rgba(99,102,241,0.6)]"
                            : "scale-75 border-slate-300 dark:border-white/40 bg-white dark:bg-slate-900"
                            }`}
                    />
                </div>

                {/* Connector line dari titik ke kartu */}
                <div
                    className={`hidden lg:block absolute top-1/2 -translate-y-1/2 h-px w-8 bg-linear-to-r transition-opacity duration-700 ${inView ? "opacity-100" : "opacity-0"
                        } ${isLeft
                            ? "right-1/2 mr-2 from-transparent to-indigo-400/70"
                            : "left-1/2 ml-2 from-indigo-400/70 to-transparent"
                        }`}
                />

                {/* Kartu konten, bergantian kiri / kanan.
          Mobile: semua rata kiri mengikuti garis di sisi kiri layar. */}
                <div
                    className={`w-full flex ${isLeft ? "lg:justify-start" : "lg:justify-end"
                        } justify-start pl-12 lg:pl-0`}
                >
                    <div
                        className={`group relative w-full lg:w-[calc(50%-3rem)] font-montserrat transition-all duration-700 ease-out ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                            }`}
                    >
                        <div
                            className={`relative flex flex-col justify-center rounded-2xl border-2 border-slate-300 dark:border-white/10 bg-white/70 dark:bg-white/4 backdrop-blur-sm px-6 py-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-indigo-300/60 dark:hover:border-indigo-400/30 ${isLeft ? "lg:text-right items-end" : "lg:text-left items-start"
                                }`}
                        >
                            {/* Nomor urut, samar di pojok kartu */}
                            <span
                                className={`pointer-events-none top-3 text-4xl font-black font-bebas-neue text-slate-900/50 dark:text-white/6 select-none ${isLeft ? "left-4 lg:right-4 lg:left-auto" : "left-4"
                                    }`}
                            >
                                {number}
                            </span>

                            {/* Year badge */}
                            <span
                                className={`relative w-max inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-[0.15em] uppercase bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300 mb-3 ${isLeft ? "lg:flex-row-reverse" : ""
                                    }`}
                            >
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-300" />
                                {item.year}
                            </span>

                            <h3 className="relative text-xl md:text-2xl font-bold uppercase font-bebas-neue tracking-wide text-slate-900 dark:text-white">
                                {item.title}
                            </h3>

                            <p className="relative text-sm text-slate-600 dark:text-gray-400 mb-2">
                                {item.org}
                            </p>

                            <p className="relative text-slate-700 dark:text-gray-300 text-sm leading-relaxed">
                                {item.desc}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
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
    return (
        <section
            id="tech-stack"
            className="min-h-screen bg-white text-gray-900 dark:bg-transparent dark:text-white"
        >
            <div className="w-full py-12">
                {/* Header Section */}
                <div className="w-full px-4 md:px-8 lg:px-12 xl:px-24 flex items-start lg:items-center flex-col lg:flex-row gap-2 lg:gap-16 mb-16">
                    <FadeIn>
                        <p className="w-full max-w-2xl font-montserrat text-slate-600 dark:text-gray-300">
                            These are some of the tools and technologies I use in my web
                            development journey. While I&apos;m still learning some of them, I&apos;ve
                            gained hands-on experience through various personal and academic
                            projects.
                        </p>
                    </FadeIn>
                    <FadeIn>
                        {/* Vertical Bar */}
                        <div className="hidden lg:block w-1 h-22 rounded-full bg-slate-300 dark:bg-white/20"></div>
                    </FadeIn>
                    <FadeIn>
                        <h1 className="relative text-5xl md:text-6xl lg:text-7xl uppercase font-black font-bebas-neue tracking-wide text-slate-900 dark:text-white">
                            Experiences
                        </h1>
                    </FadeIn>
                </div>

                {/* Timeline */}
                <div className="w-full px-4 md:px-8 lg:px-12 xl:px-24 relative">
                    {/* Vertical Line */}
                    <div
                        className="
          absolute
          top-0
          bottom-0
          left-4
          lg:left-1/2
          lg:-translate-x-1/2
          w-0.5
          bg-slate-300
          dark:bg-white/20
        "
                    />

                    <div className="relative">
                        {experiences.map((item, index) => (
                            <ExperienceCheckpoint
                                key={item.year + item.title}
                                item={item}
                                index={index}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}