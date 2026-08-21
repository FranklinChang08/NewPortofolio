import React from "react";
import "../globals.css";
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
} from "react-icons/si";
import ExperienceLayout from "../component/About/experienceLayout";
import FadeIn from "../component/Animation/FadeIn";
export const metadata = {
  title: "About Me | Sebascript",
  description:
    "Learn more about my background, software development journey, technical skills, and passion for building digital experiences.",
};
export default function About() {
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


  return (
    <>
      <section className="w-full">
        <div className="relative">
          <div className="relative h-96 w-full">
            <Image
              src="/images/WhiteThemeBackground.jpg"
              alt=""
              fill
              priority
              className="object-cover dark:hidden"
            />

            <Image
              src="/images/background-contact.jpg"
              alt=""
              fill
              priority
              className="hidden object-cover dark:block"
            />

            <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent" />
          </div>
          <div className="absolute left-0 top-1/2 w-full -translate-y-1/2 px-4 md:px-8 lg:px-12 xl:px-24">
            <FadeIn>
              <span className="font-montserrat text-lg font-bold uppercase">
                Sebascript
              </span>

              <h1 className="mt-2 font-bebas-neue text-8xl font-bold uppercase md:text-7xl lg:text-8xl">
                About <span className="text-primary">Me</span>
              </h1>

              <p className="mt-4 max-w-2xl font-montserrat text-sm leading-7 text-gray-700 dark:text-gray-300 md:text-base">
                Get to know more about my journey in software development, the
                technologies I work with, and my continuous passion for learning
                and building meaningful digital experiences.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section id="about-me">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 lg:gap-16 py-24 px-4 md:px-8 lg:px-12 xl:px-24 font-montserrat">
          {/* Image */}
          <div className="relative w-full h-full">
            <FadeIn>
              <Image
                src="/images/profile.jpg"
                alt="Profile"
                className="
          w-full rounded-xl

          border border-gray-200
          shadow-md

          dark:border-white/20
          dark:shadow-none
        "
              />
            </FadeIn>
            <FadeIn
              className="
          absolute -bottom-6 right-1/2 translate-x-1/2
          lg:-right-6 lg:translate-x-0

          w-max rounded-xl px-5 py-3 text-sm font-medium

          bg-primary
          border border-gray-200
          text-white
          shadow-lg

          dark:bg-white/10
          dark:border-white/20
          dark:text-white
          dark:backdrop-blur-md
          dark:shadow-none
        "
            >
              <h6>Riau Islands, Indonesia</h6>
            </FadeIn>
          </div>

          {/* Content */}
          <div className="col-span-2 mt-16 lg:mt-0 flex flex-col justify-center space-y-8">
            <FadeIn>
              <h3 className="text-3xl font-semibold text-gray-900 dark:text-white">
                Hello, I&apos;m a Software Developer
              </h3>
            </FadeIn>
            <FadeIn>
              <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-8">
                <p>
                  I&apos;m a passionate Software Developer with a strong interest in
                  building efficient, user-centered digital solutions. I&apos;m more
                  focused on frontend development, creating engaging and meaningful
                  user experiences, while also capable of handling backend
                  development when needed.
                </p>

                <p>
                  Currently, I&apos;m still in the learning stage, continuously exploring
                  modern frameworks, tools, and best practices in web development.
                  For me, every project is an opportunity to grow, experiment, and
                  turn ideas into impactful products.
                </p>
              </div>
            </FadeIn>
            <FadeIn>
              {/* Technologies */}
              <div className="flex flex-wrap gap-3">
                {technologies.map((tech, index) => (
                  <div
                    key={index}
                    className="
              rounded-full px-5 py-2 text-xs font-medium

              bg-gray-50
              border border-gray-500
              text-gray-700

              dark:bg-white/10
              dark:border-white/20
              dark:text-white
              dark:backdrop-blur-md

              transition-all duration-300
              hover:border-primary
              hover:text-primary
            "
                  >
                    {tech.name}
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
      <section
        id="tech-stack"
        className="bg-white text-gray-900 dark:bg-transparent dark:text-white"
      >
        <div className="w-full py-12">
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

      <ExperienceLayout />
    </>
  );
}
