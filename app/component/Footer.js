import React from "react";
import "../globals.css";
import Link from "next/link";

import {
  FaInstagram,
  FaGithub,
  FaArrowUp,
  FaLinkedin,
} from "react-icons/fa6";

import FadeIn from "./Animation/FadeIn";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Project", href: "/project" },
    { name: "Contact", href: "/contact" },
  ];

  const socialLinks = [
    { icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/franklin_chang_08/" },
    { icon: FaLinkedin, label: "Linkedin", href: "https://www.linkedin.com/in/franklinsebastianfelix" },
    { icon: FaGithub, label: "GitHub", href: "https://github.com/FranklinChang08" },
  ];

  return (
    <footer
      data-footer
      className="relative w-full px-6 py-12 md:px-10 md:py-16 font-montserrat bg-background text-foreground">
      <div className="mx-auto max-w-7xl">

        {/* =========================
            MAIN FOOTER
        ========================= */}
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">

          {/* Brand */}
          <div className="max-w-xl text-center lg:text-left">
            <FadeIn>
              <Link
                href="/"
                className="inline-block font-montserrat text-2xl font-bold uppercase tracking-wider transition-colors duration-300 hover:text-primary">
                Sebascript
              </Link>
            </FadeIn>

            <FadeIn>
              <p
                className="mt-4 max-w-lg text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                Bringing ideas to life through modern design and powerful web
                development — creating meaningful digital experiences that
                leave a lasting impression.
              </p>
            </FadeIn>
          </div>

          {/* Navigation */}
          <FadeIn>
            <div className="text-center lg:text-right">
              <p
                className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                Navigation
              </p>

              <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 lg:justify-end">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className=" relative text-sm font-medium text-zinc-700 transition-colors duration-300 hover:text-primary dark:text-zinc-300 dark:hover:text-primary">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>

        {/* Divider */}
        <FadeIn>
          <div className="my-10 h-px w-full bg-zinc-200 dark:bg-zinc-800" />
        </FadeIn>

        {/* =========================
            BOTTOM FOOTER
        ========================= */}
        <FadeIn>
          <div
            className="flex flex-col items-center gap-6 lg:flex-row lg:justify-between
            "
          >
            {/* Copyright */}
            <div className="text-center lg:text-left">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                © {currentYear} Sebascript. All rights reserved.
              </p>
            </div>

            {/* Email */}
            <Link
              href="mailto:franklinchang0129@gmail.com"
              className="text-xs text-zinc-600 transition-colors duration-300 hover:text-primary dark:text-zinc-400 dark:hover:text-primary
              "
            >
              franklinchang0129@gmail.com
            </Link>

            {/* Social */}
            <ul className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <li key={social.label}>
                    <Link
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="group flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-zinc-100 text-zinc-70
                       transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-white dark:border-zinc-800
                     dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-primary dark:hover:bg-primary dark:hover:text-white
                      "
                    >
                      <Icon size={16} />
                    </Link>
                  </li>
                );
              })}

              {/* Back to top */}
              <li>
                <Link
                  href="#"
                  aria-label="Back to top"
                  className=" ml-2 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white transition-all duration-300 hover:-translate-y-1 hover:scale-105
                  "
                >
                  <FaArrowUp size={14} />
                </Link>
              </li>
            </ul>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}