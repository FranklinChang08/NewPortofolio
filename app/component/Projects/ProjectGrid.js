"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import Image from "next/image";

import {
    SiTailwindcss,
    SiLaravel,
} from "react-icons/si";

import {
    FaCheckCircle,
    FaFolderOpen,
    FaCalendarAlt,
    FaBriefcase,
    FaCircle,
    FaExternalLinkAlt,
    FaGithub,
} from "react-icons/fa";
import FadeIn from "../Animation/FadeIn";

// Modal tidak perlu masuk initial bundle.
// Baru dimuat ketika dibutuhkan.
const Modal = dynamic(() => import("../Modal"));

const projects = [
    {
        type: "Website",
        title: "DonghuaVerse",
        desc: "A personal full-stack streaming platform for exploring and watching Chinese animation (donghua) through a clean and responsive web interface.",
        longDesc:
            "DonghuaVerse is a personal full-stack web application built to improve my backend and frontend development skills. The platform allows users to discover and watch Chinese animation (donghua) through an organized interface with genre categorization, search functionality, and embedded video streaming. This project demonstrates my ability to design database relationships, build scalable Laravel applications, and create responsive user interfaces using modern web technologies.",
        img: "/images/donghuaverse.png",
        year: "2024",
        status: "Completed",
        projectType: "Personal Project",
        availability: "Source Code Only",
        technologies: [
            { icon: SiLaravel, name: "Laravel" },
            { icon: SiTailwindcss, name: "Tailwind CSS" },
            { icon: SiTailwindcss, name: "Preline UI" },
        ],
        features: [
            "User authentication and authorization",
            "Browse, search, and filter donghua by genre",
            "Embedded streaming player integration",
            "Dynamic genre and episode management",
            "Admin dashboard for content management",
            "Responsive layout for desktop and mobile devices",
            "Optimized relational database structure",
        ],
        job: "Full-Stack Developer",
        github: "",
        demo: "",
    },

    {
        type: "Website",
        title: "Jovarental",
        desc: "A collaborative vehicle rental platform developed during my internship, connecting customers with vehicle providers through an integrated booking system.",
        longDesc:
            "Jovarental is a web-based vehicle rental platform developed as part of my internship at PT Pundi Mas Berjaya. I worked primarily on the frontend, implementing responsive interfaces, improving user experience, and collaborating with the development team using Git. This project provided valuable experience working in a professional software development workflow.",
        img: "/images/jovarental.png",
        year: "2025",
        status: "Completed",
        projectType: "Internship Project",
        availability: "Private",
        technologies: [
            { icon: SiLaravel, name: "Laravel" },
            { icon: SiTailwindcss, name: "Tailwind CSS" },
            { icon: SiTailwindcss, name: "Preline UI" },
        ],
        features: [
            "Vehicle browsing and detail pages",
            "Rental booking workflow",
            "Responsive customer dashboard",
            "Booking status management",
            "Interactive forms with validation",
            "Role-based interface",
            "Mobile-first responsive design",
        ],
        job: "Front-End Developer",
        github: "",
        demo: "",
    },

    {
        type: "Website",
        title: "Zalvéra",
        desc: "A personal fashion e-commerce website showcasing modern UI/UX design and full-stack web development practices.",
        longDesc:
            "Zalvéra is a self-initiated e-commerce project created to strengthen my skills in building modern web applications. The project emphasizes responsive design, reusable components, and clean user experience while simulating a real online shopping platform. It serves as a portfolio project demonstrating both frontend and backend development capabilities.",
        img: "/images/zalvera.png",
        year: "2025",
        status: "In Development",
        projectType: "Personal Project",
        availability: "Source Code Only",
        technologies: [
            { icon: SiLaravel, name: "Laravel" },
            { icon: SiTailwindcss, name: "Tailwind CSS" },
            { icon: SiTailwindcss, name: "Preline UI" },
        ],
        features: [
            "Modern responsive landing page",
            "Product catalog with category filtering",
            "Product detail pages",
            "Shopping cart functionality",
            "Wishlist system",
            "Admin product management",
            "Reusable UI component architecture",
        ],
        job: "Full-Stack Developer",
        github: "",
        demo: "",
    },
];

export default function ProjectsGrid() {
    const [selectedProject, setSelectedProject] = useState(null);

    const openProject = (project) => {
        setSelectedProject(project);
    };

    const closeProject = () => {
        setSelectedProject(null);
    };

    return (
        <>
            <div className="mt-8 grid w-full grid-cols-1 gap-6 font-montserrat md:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                    <FadeIn key={project.title}>
                        <button
                            type="button"
                            onClick={() => openProject(project)}
                            className="
              group relative overflow-hidden rounded-xl text-left
              cursor-pointer
              border-2 border-gray-300 bg-white shadow-sm
              transition-transform duration-300 ease-in-out
              hover:-translate-y-2 hover:scale-[1.02] hover:shadow-xl
              dark:border-white/20 dark:bg-white/10 dark:shadow-none
              dark:hover:border-white/40 dark:hover:bg-white/20
            "
                        >
                            {/* Project Image */}
                            <div className="relative aspect-video w-full">
                                <Image
                                    src={project.img}
                                    alt={project.title}
                                    fill
                                    sizes="
                (max-width: 768px) 100vw,
                (max-width: 1024px) 50vw,
                33vw
              "
                                    className="rounded-t-xl object-cover"
                                />
                            </div>

                            {/* Content */}
                            <div className="space-y-4 p-5">
                                <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                                    {project.title}
                                </h4>

                                <p className="line-clamp-3 text-sm text-gray-600 dark:text-gray-300">
                                    {project.desc}
                                </p>

                                <h6 className="font-semibold text-gray-800 dark:text-gray-100">
                                    {project.job}
                                </h6>

                                {/* Technologies */}
                                <div className="flex flex-wrap gap-2">
                                    {project.technologies.map((tech) => {
                                        const Icon = tech.icon;

                                        return (
                                            <span
                                                key={`${project.title}-${tech.name}`}
                                                className="
                      flex items-center gap-2 rounded-full
                      border border-gray-200 bg-gray-50
                      px-3 py-1 text-sm font-medium text-gray-700
                      dark:border-white dark:bg-white dark:text-black
                    "
                                            >
                                                <Icon size={15} aria-hidden="true" />
                                                <span>{tech.name}</span>
                                            </span>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Hover Overlay */}
                            <span
                                aria-hidden="true"
                                className="
              pointer-events-none absolute inset-0 rounded-xl
              bg-linear-to-br from-black/5 via-transparent to-transparent
              opacity-0 transition-opacity duration-300
              group-hover:opacity-100
              dark:from-white/20
            "
                            />
                        </button>
                    </FadeIn>
                ))}
            </div>

            {/* Project Modal */}
            {selectedProject && (
                <Modal
                    isOpen={true}
                    onClose={closeProject}
                    title={selectedProject.title}
                >
                    <div className="overflow-hidden rounded-lg bg-white text-gray-900 dark:bg-black dark:text-zinc-100">
                        {/* Hero Image */}
                        <div className="relative aspect-video w-full">
                            <Image
                                src={selectedProject.img}
                                alt={selectedProject.title}
                                fill
                                className="w-full"
                            />
                        </div>

                        <div className="space-y-8 p-6">
                            {/* Badge */}
                            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
                                <FaFolderOpen aria-hidden="true" />
                                {selectedProject.type}
                            </span>

                            {/* Title & Description */}
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 dark:text-zinc-100">
                                    {selectedProject.title}
                                </h2>

                                <p className="mt-4 leading-8 text-justify text-gray-600 dark:text-zinc-400">
                                    {selectedProject.longDesc}
                                </p>
                            </div>

                            {/* Overview */}
                            <div className="border-t border-gray-200 pt-6 dark:border-zinc-800">
                                <h3 className="mb-5 text-xl font-semibold">
                                    Project Overview
                                </h3>

                                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                                    <OverviewCard
                                        icon={<FaBriefcase size={18} />}
                                        label="Role"
                                        value={selectedProject.job}
                                    />

                                    <OverviewCard
                                        icon={<FaFolderOpen size={18} />}
                                        label="Type"
                                        value={selectedProject.type}
                                    />

                                    <OverviewCard
                                        icon={<FaCalendarAlt size={18} />}
                                        label="Year"
                                        value={selectedProject.year}
                                    />

                                    <OverviewCard
                                        icon={
                                            <FaCircle
                                                size={10}
                                                className={
                                                    selectedProject.status === "Completed"
                                                        ? "text-green-500"
                                                        : "text-yellow-500"
                                                }
                                            />
                                        }
                                        label="Status"
                                        value={selectedProject.status}
                                    />
                                </div>
                            </div>

                            {/* Technologies */}
                            <div className="border-t border-gray-200 pt-6 dark:border-zinc-800">
                                <h3 className="mb-5 text-xl font-semibold">
                                    Technologies
                                </h3>

                                <div className="flex flex-wrap gap-3">
                                    {selectedProject.technologies.map((tech) => {
                                        const Icon = tech.icon;

                                        return (
                                            <span
                                                key={`${selectedProject.title}-${tech.name}`}
                                                className="
                        flex items-center gap-2 rounded-full
                        border border-gray-200 bg-white
                        px-4 py-2 text-sm
                        transition-colors hover:border-indigo-500
                        hover:text-indigo-500
                        dark:border-zinc-800 dark:bg-zinc-900
                      "
                                            >
                                                <Icon size={18} aria-hidden="true" />
                                                <span>{tech.name}</span>
                                            </span>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Features */}
                            <div className="border-t border-gray-200 pt-6 dark:border-zinc-800">
                                <h3 className="mb-5 text-xl font-semibold">
                                    Key Features
                                </h3>

                                <div className="grid gap-4 md:grid-cols-2">
                                    {selectedProject.features.map((feature) => (
                                        <div
                                            key={feature}
                                            className="
                      group flex gap-3 rounded-xl
                      border border-gray-200 bg-white p-4
                      transition-transform duration-300
                      hover:-translate-y-1 hover:border-indigo-500
                      hover:shadow-lg
                      dark:border-zinc-800 dark:bg-zinc-900
                    "
                                        >
                                            <FaCheckCircle
                                                size={18}
                                                className="mt-1 shrink-0 text-indigo-500"
                                                aria-hidden="true"
                                            />

                                            <p className="leading-7 text-gray-600 dark:text-zinc-400">
                                                {feature}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Buttons */}
                            {(selectedProject.demo || selectedProject.github) && (
                                <div className="flex flex-wrap gap-4 border-t border-gray-200 pt-6 dark:border-zinc-800">
                                    {selectedProject.demo && (
                                        <a
                                            href={selectedProject.demo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="
                      inline-flex items-center gap-2 rounded-xl
                      bg-indigo-600 px-5 py-3 font-medium text-white
                      transition-colors hover:bg-indigo-700
                    "
                                        >
                                            <FaExternalLinkAlt aria-hidden="true" />
                                            Live Demo
                                        </a>
                                    )}

                                    {selectedProject.github && (
                                        <a
                                            href={selectedProject.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="
                      inline-flex items-center gap-2 rounded-xl
                      border border-gray-200 bg-white px-5 py-3
                      font-medium transition-colors
                      hover:border-indigo-500 hover:bg-indigo-50
                      dark:border-zinc-800 dark:bg-zinc-900
                      dark:hover:bg-zinc-800
                    "
                                        >
                                            <FaGithub aria-hidden="true" />
                                            GitHub Repository
                                        </a>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </Modal>
            )}
        </>
    );
}

function OverviewCard({ icon, label, value }) {
    return (
        <div
            className="
        rounded-xl border border-gray-200 bg-gray-50 p-4
        transition-colors hover:border-indigo-500
        dark:border-zinc-800 dark:bg-zinc-900
      "
        >
            <div className="mb-2 text-indigo-500">
                {icon}
            </div>

            <p className="text-xs uppercase tracking-wider text-gray-500 dark:text-zinc-500">
                {label}
            </p>

            <p className="mt-2 font-semibold">
                {value}
            </p>
        </div>
    );
}