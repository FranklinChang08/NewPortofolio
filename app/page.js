import React from "react";
import { FaPhp } from "react-icons/fa6";
import Image from "next/image";
import {
  FaJs,
  FaNodeJs,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
} from "react-icons/fa";
import {
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiLaravel,
} from "react-icons/si";

import { LuPanelsTopLeft, LuConstruction, LuCode } from "react-icons/lu";
import { IoMdArrowDropleftCircle as IconArrow } from "react-icons/io";
import FadeIn from "./component/Animation/FadeIn";
export const metadata = {
  title: "Sebascript | Software Developer",
  description:
    "Personal portfolio showcasing my projects, skills, experience, and journey in software development.",
};
export default function Home() {
  const type = ["Creative", "User Friendly", "Modern", "Responsive"];
  const repeated = Array(4).fill(type).flat(); // ini seperti array pada type tapi ada 4 kali
  const service = [
    {
      icon: <LuPanelsTopLeft />,
      title: "Modern & responsive web design",
      desc: "Designs that are visually appealing and adapt perfectly to all devices.",
    },
    {
      icon: <LuCode />,
      title: "Clean and optimized code",
      desc: "Fast, efficient, and well-structured code for better performance.",
    },
    {
      icon: <LuPanelsTopLeft />,
      title: "Frontend & backend development",
      desc: "Complete development from user interface to server-side logic.",
    },
    {
      icon: <LuConstruction />,
      title: "Ongoing support & maintenance",
      desc: "Regular updates, bug fixes, and long-term technical support.",
    },
  ];
  const technologies = [
    { name: "PHP", icon: FaPhp },
    { name: "JavaScript", icon: FaJs },
    { name: "Node.js", icon: FaNodeJs },
    { name: "Python", icon: FaPython },
    { name: "HTML", icon: FaHtml5 },
    { name: "CSS", icon: FaCss3Alt },
    { name: "Git", icon: FaGitAlt },
    { name: "MongoDB", icon: SiMongodb },
    { name: "MySQL", icon: SiMysql },
    { name: "Next.js", icon: SiNextdotjs },
    { name: "TypeScript", icon: SiTypescript },
    { name: "Tailwind", icon: SiTailwindcss },
  ];

  const projects = [
    {
      title: "DonghuaVerse",
      desc: "A personal full-stack streaming platform for exploring and watching Chinese animation (donghua) through a clean and responsive web interface.",
      longDesc:
        "DonghuaVerse is a personal full-stack web application built to improve my backend and frontend development skills. The platform allows users to discover and watch Chinese animation (donghua) through an organized interface with genre categorization, search functionality, and embedded video streaming. This project demonstrates my ability to design database relationships, build scalable Laravel applications, and create responsive user interfaces using modern web technologies.",
      img: "./images/donghuaverse.png",

      technologies: [
        { icon: SiLaravel, name: "Laravel" },
        { icon: SiTailwindcss, name: "Tailwind CSS" },
        { icon: SiTailwindcss, name: "Preline UI" },
      ],
      job: "Full-Stack Developer",
    },

    {
      title: "Jovarental",
      desc: "A collaborative vehicle rental platform developed during my internship, connecting customers with vehicle providers through an integrated booking system.",
      longDesc:
        "Jovarental is a web-based vehicle rental platform developed as part of my internship at PT Pundi Mas Berjaya. I worked primarily on the frontend, implementing responsive interfaces, improving user experience, and collaborating with the development team using Git. This project provided valuable experience working in a professional software development workflow.",
      img: "./images/jovarental.png",

      technologies: [
        { icon: SiLaravel, name: "Laravel" },
        { icon: SiTailwindcss, name: "Tailwind CSS" },
        { icon: SiTailwindcss, name: "Preline UI" },
      ],

      job: "Front-End Developer",
    },

    {
      title: "Zalvéra",
      desc: "A personal fashion e-commerce website showcasing modern UI/UX design and full-stack web development practices.",
      longDesc:
        "Zalvéra is a self-initiated e-commerce project created to strengthen my skills in building modern web applications. The project emphasizes responsive design, reusable components, and clean user experience while simulating a real online shopping platform. It serves as a portfolio project demonstrating both frontend and backend development capabilities.",
      img: "./images/zalvera.png",

      technologies: [
        { icon: SiLaravel, name: "Laravel" },
        { icon: SiTailwindcss, name: "Tailwind CSS" },
        { icon: SiTailwindcss, name: "Preline UI" },
      ],

      job: "Full-Stack Developer",
    },
  ];

  return (
    <>
      <section id="hero-section">
        <div className="w-full h-screen flex flex-col items-start md:items-center justify-center gap-2 p-4 relative">
          <FadeIn>
            <h1 className="font-bebas-neue text-8xl">
              Creative Design & <span className="text-primary">Web Development</span>
            </h1>
          </FadeIn>
          <FadeIn className="w-full md:w-3/4 lg:w-1/2 text-start md:text-center">
            <p>
              Passionate about design and code, I bring a creative touch to web
              development — building clean, responsive, and purposeful websites
              that connect with users.
            </p>
          </FadeIn>
          <FadeIn>
            <div className="flex items-center justify-around gap-4 mt-6">
              <a href="/about" className="bg-white text-black border-2 border-black dark:border-0 px-6 py-2 rounded-md font-montserrat text-sm font-semibold">
                About Me
              </a>
              <a href="/contact" className="bg-primary text-white px-6 py-2 rounded-md font-montserrat text-sm font-semibold">
                Contact Me
              </a>
            </div>
          </FadeIn>
        </div>
      </section>
      <FadeIn>
        <section id="marquee">
          <div
            className="
      overflow-hidden whitespace-nowrap
      p-4 rotate-4
      font-montserrat font-bold uppercase

      bg-primary text-white shadow-md

      dark:bg-white
      dark:text-black
    "
          >
            <div className="animate-marquee">
              {repeated.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center shrink-0"
                >
                  <div
                    className="
              w-2 h-2 rounded-full

              bg-white

              dark:bg-black
            "
                  ></div>

                  <h1 className="mx-8 text-md">
                    {item}
                  </h1>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>
      <section id="service">
        <div className="w-full py-36 px-4 md:px-8 lg:px-12 xl:px-24 font-montserrat grid grid-cols-1 lg:grid-cols-2 place-items-center gap-8">
          {/* Left Content */}
          <div className="space-y-6">
            <div>
              <FadeIn>
                <h6 className="font-bold uppercase text-gray-700 dark:text-gray-300">
                  My Service
                </h6>
              </FadeIn>

              <FadeIn>
                <h1 className="font-bebas-neue text-6xl md:text-7xl text-primary">
                  What I Do For You
                </h1>
              </FadeIn>
            </div>

            <ul className="space-y-4 text-justify text-gray-600 dark:text-gray-300">
              <FadeIn>
                <li>
                  <span className="mr-2 font-bold uppercase text-primary">
                    You imagine it, I build it.
                  </span>

                  <span>
                    I create websites that not only look great, but also perform
                    flawlessly across all devices. From the very first sketch to the
                    final line of code, I combine thoughtful design with clean,
                    efficient development to bring your vision to life.
                  </span>
                </li>
              </FadeIn>

              <FadeIn>
                <li>
                  <span>
                    Whether you need a sleek portfolio, a business website, or a custom
                    web application — I deliver solutions that are fast, responsive,
                    user-friendly, and easy to manage. Whether it&apos;s design, code, or
                    both — I&apos;ve got you covered from start to finish.
                  </span>
                </li>
              </FadeIn>
            </ul>

            <FadeIn>
              <a
                href="/contact"
                className="
          inline-flex items-center rounded-lg
          bg-primary px-6 py-3
          text-sm font-semibold text-white
          transition-all duration-300
          hover:-translate-y-1 hover:shadow-lg
        "
              >
                Contact Me For Detail
              </a>
            </FadeIn>
          </div>

          {/* Services */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {service.map((item, index) => (
              <FadeIn key={index}>
                <div
                  className="
            rounded-xl p-6 space-y-4
            transition-all duration-300
            hover:-translate-y-2 hover:shadow-xl

            bg-white
            border-2 border-gray-300
            shadow-lg

            dark:bg-white/10
            dark:border-white/20
            dark:backdrop-blur-md
            dark:shadow-none
            dark:hover:bg-white/20
            dark:hover:border-white/40
            dark:hover:shadow-2xl
            dark:hover:shadow-white/10
          "
                >
                  {/* Icon */}
                  <div
                    className="
              flex items-center justify-center
              w-14 h-14 rounded-lg
              bg-primary text-white text-2xl
            "
                  >
                    {item.icon}
                  </div>

                  {/* Title */}
                  <h2 className="text-lg font-bold uppercase text-gray-900 dark:text-white">
                    {item.title}
                  </h2>

                  {/* Description */}
                  <p className="text-sm leading-7 text-gray-600 dark:text-gray-300">
                    {item.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
      <section
        id="tech-stack"
        className="min-h-screen bg-white text-gray-900 dark:bg-transparent dark:text-white"
      >
        <div className="w-full py-24">
          {/* Header */}
          <div className="w-full px-4 md:px-8 lg:px-12 xl:px-24 flex flex-col lg:flex-row items-start lg:items-center gap-2 lg:gap-16 mb-16">
            <FadeIn>
              <h1 className="text-5xl md:text-6xl lg:text-7xl uppercase font-black font-bebas-neue">
                Skills & <span className="text-primary">Tools</span>
              </h1>
            </FadeIn>

            <FadeIn>
              <div className="hidden lg:block w-px h-20 bg-gray-300 dark:bg-white/20"></div>
            </FadeIn>

            <FadeIn>
              <p className="w-full max-w-2xl font-montserrat text-gray-600 dark:text-gray-300">
                These are some of the tools and technologies I use in my web
                development journey. While I&apos;m still learning some of them, I&apos;ve
                gained hands-on experience through various personal and academic
                projects.
              </p>
            </FadeIn>
          </div>

          {/* Tech Grid */}
          <div className="grid grid-cols-5 md:grid-cols-6 lg:grid-cols-7 xl:grid-cols-9 gap-4 md:gap-6 lg:gap-8 px-4 md:px-8 lg:px-12 xl:px-24">
            {technologies.map((tech, index) => {
              const IconComponent = tech.icon;

              return (
                <FadeIn key={index}>
                  <div
                    className="group relative aspect-square select-none transition-all duration-300 hover:-translate-y-2 hover:scale-105 font-montserrat"
                  >
                    {/* Card */}
                    <div
                      className="
                absolute inset-0 rounded-xl

                bg-white border-2 border-gray-300 shadow-sm

                dark:bg-white/10
                dark:border-white/20
                dark:backdrop-blur-md
                dark:shadow-none

                group-hover:shadow-xl
                group-hover:border-primary/30

                dark:group-hover:bg-white/20
                dark:group-hover:border-white/40
                dark:group-hover:shadow-2xl
                dark:group-hover:shadow-white/10

                transition-all duration-300
              "
                    ></div>

                    {/* Content */}
                    <div
                      className="
                relative z-10 flex h-full flex-col items-center justify-center

                text-gray-700
                dark:text-white

                group-hover:text-primary
                transition-colors duration-300
              "
                    >
                      <IconComponent
                        size={45}
                        className="mb-2 transition-all duration-300 group-hover:scale-110"
                      />

                      <p className="hidden lg:block group-hover:font-semibold">
                        {tech.name}
                      </p>
                    </div>

                    {/* Hover Overlay */}
                    <div
                      className="
                absolute inset-0 rounded-xl

                bg-linear-to-br
                from-black/5 via-transparent to-transparent

                dark:from-white/20

                opacity-0
                group-hover:opacity-100
                transition-opacity duration-300
              "
                    ></div>

                    {/* Inner Border */}
                    <div
                      className="
                absolute inset-1 rounded-lg

                border border-gray-100
                group-hover:border-gray-300

                dark:border-white/10
                dark:group-hover:border-white/30

                transition-all duration-300
              "
                    ></div>

                    {/* Mobile Tooltip */}
                    <span
                      className="
                absolute left-1/2 -translate-x-1/2 -top-4 z-20

                hidden group-hover:block lg:group-hover:hidden

                rounded-md px-4 py-1 text-xs font-montserrat

                bg-white border border-gray-200
                text-gray-700 shadow-md

                dark:bg-white/10
                dark:border-white/20
                dark:text-white
                dark:backdrop-blur-xl
              "
                    >
                      {tech.name}
                    </span>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>
      <section id="project-highlight">
        <div className="w-full px-4 md:px-8 lg:px-12 xl:px-24 py-24 flex flex-col justify-center items-center gap-4">
          <FadeIn>
            <h2 className="text-6xl font-bebas-neue mb-2">
              Featured <span className="text-primary">Projects</span>
            </h2>
          </FadeIn>

          <FadeIn>
            <p className="text-center w-full lg:w-3/4 text-sm md:text-base font-montserrat text-gray-600 dark:text-gray-300">
              A selection of software engineering projects that demonstrate my ability
              to design scalable systems, implement clean architecture, and solve
              real-world problems through efficient and maintainable code.
            </p>
          </FadeIn>

          <div className="font-montserrat grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {projects.map((project, index) => {
              return (
                <FadeIn key={index}>
                  <div
                    className="
              relative overflow-hidden rounded-xl group cursor-pointer
              transition-all duration-300 ease-in-out
              hover:-translate-y-2 hover:scale-[1.02]

              bg-white border-2 border-gray-300 shadow-sm hover:shadow-xl

              dark:bg-white/10
              dark:border-white/20
              dark:backdrop-blur-md
              dark:shadow-none
              dark:hover:bg-white/20
              dark:hover:border-white/40
              dark:hover:shadow-2xl
              dark:hover:shadow-white/10
            "
                  >
                    {project.img && (
                      <Image
                        src={project.img}
                        alt={project.title}
                        fill
                        className="
                  w-full rounded-t-xl

                  border-b border-gray-200

                  dark:border-white/20
                "
                      />
                    )}

                    <div className="p-5 space-y-4">
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                        {project.title}
                      </h4>

                      <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3">
                        {project.desc}
                      </p>

                      <h6 className="font-semibold text-gray-800 dark:text-gray-100">
                        {project.job}
                      </h6>

                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, index) => {
                          const IconComponent = tech.icon;

                          return (
                            <div
                              key={index}
                              className="
                        flex items-center gap-2
                        rounded-full px-3 py-1 text-sm font-medium

                        bg-gray-50
                        border border-gray-200
                        text-gray-700

                        dark:bg-white
                        dark:text-black
                        dark:border-white
                      "
                            >
                              <IconComponent size={15} />
                              <span>{tech.name}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Hover Overlay */}
                    <div
                      className="
                absolute inset-0 rounded-xl
                bg-linear-to-br
                from-black/5 via-transparent to-transparent

                dark:from-white/20

                opacity-0
                group-hover:opacity-100
                transition-opacity duration-300
              "
                    ></div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
          <FadeIn>

            <a
              href="/project"
              className="
        mt-4 flex items-center gap-4 rounded-full
        px-6 py-2 font-montserrat font-medium
        transition-all duration-200
        hover:-translate-y-1 group

        bg-white
        border-2 border-gray-300
        text-gray-700
        shadow-sm
        hover:border-primary
        hover:shadow-lg

        dark:bg-white/10
        dark:border-white/20
        dark:text-white
        dark:backdrop-blur-md
        dark:hover:bg-white/20
        dark:hover:border-white/40
        dark:hover:shadow-none
      "
            >
              <p className="relative">
                View All Projects

                <span
                  className="
            absolute bottom-0 left-0
            h-0.5 w-0 rounded-full
            bg-primary
            transition-all duration-200
            group-hover:w-full
          "
                ></span>
              </p>

              <div
                className="
          flex h-10 w-10 items-center justify-center
          rounded-full bg-primary text-white
          transition-transform duration-200
          group-hover:rotate-180
        "
              >
                <IconArrow size={20} />
              </div>
            </a>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
