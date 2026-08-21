"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import "../globals.css";
import { FaInstagram, FaFacebookF, FaGithub, FaLinkedin } from "react-icons/fa6";

function Navbar() {
  const link = [
    { name: "Home", url: "/" },
    { name: "About", url: "/about" },
    { name: "Project", url: "/project" },
    { name: "Contact", url: "/contact" },
  ];

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      {/* Main Navbar */}
      <div
        className={`fixed font-montserrat top-0 left-0 z-20 w-full transition-all duration-500 ${scrolled
          ? "h-16 bg-white/90 dark:bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-gray-200 dark:border-white/20"
          : "h-20 bg-transparent"
          }`}
      >
        <div className="relative flex items-center justify-between h-full px-6 md:px-12">
          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-8">
            {link.map((item, index) => (
              <Link key={item.name} href={item.url}>
                <li className="group relative">
                  <span className="text-gray-800 dark:text-white/80 hover:text-gray-600 dark:hover:text-white cursor-pointer transition-all duration-300 font-medium tracking-wide">
                    {item.name}
                  </span>
                  <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gray-800 dark:bg-white group-hover:w-full transition-all duration-300"></div>
                </li>
              </Link>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden z-10 relative p-2 rounded-lg bg-gray-100/80 dark:bg-white/10 backdrop-blur-sm border border-gray-300 dark:border-white/30 hover:bg-gray-200/80 dark:hover:bg-white/20 transition-all duration-300"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-6">
              <span
                className={`absolute top-1/2 left-1/2 w-5 h-0.5 bg-gray-800 dark:bg-white transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${isMenuOpen ? "rotate-45" : "-translate-y-1"
                  }`}
              ></span>
              <span
                className={`absolute top-1/2 left-1/2 w-5 h-0.5 bg-gray-800 dark:bg-white transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${isMenuOpen ? "opacity-0" : "opacity-100"
                  }`}
              ></span>
              <span
                className={`absolute top-1/2 left-1/2 w-5 h-0.5 bg-gray-800 dark:bg-white transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${isMenuOpen ? "-rotate-45" : "translate-y-1"
                  }`}
              ></span>
            </div>
          </button>

          {/* Logo - Always centered */}
          <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center pointer-events-none">
            <Link href="/" className="font-bold uppercase text-2xl text-gray-900 dark:text-white tracking-wider pointer-events-auto cursor-pointer hover:scale-105 transition-transform duration-300 hover:text-gray-700 dark:hover:text-gray-300">
              Sebascript
            </Link>
          </div>

          {/* Desktop Social Icons */}
          <ul className="hidden lg:flex items-center gap-6">
            {[
              { Icon: FaInstagram, href: "https://www.instagram.com/franklin_chang_08/" },
              { Icon: FaLinkedin, href: "https://www.linkedin.com/in/franklinsebastianfelix" },
              { Icon: FaGithub, href: "https://github.com/FranklinChang08" },
            ].map(({ Icon, href }, index) => (
              <li key={index}>
                <Link
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-gray-100/80 dark:bg-white/10 backdrop-blur-sm border border-gray-300 dark:border-white/30 hover:bg-gray-200/80 dark:hover:bg-white/20 transition-all duration-300 hover:scale-110"
                >
                  <Icon
                    size={20}
                    className="text-gray-700 dark:text-white/80 hover:text-gray-900 dark:hover:text-white transition-colors duration-300"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`lg:hidden fixed inset-0 bg-black/30 dark:bg-black/60 backdrop-blur-sm z-40 transition-all duration-500 ${isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
        onClick={toggleMenu}
      ></div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed top-0 left-0 z-40 h-full w-80 max-w-[85vw] bg-white/95 dark:bg-black backdrop-blur-xl border-r border-gray-200 dark:border-white/20 transform transition-all duration-500 ease-out ${isMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        {/* Mobile Menu Header */}
        <div className="p-6 border-b border-gray-200 dark:border-white/20">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Menu
          </h2>
        </div>

        {/* Mobile Navigation */}
        <div className="p-6">
          <ul className="space-y-4">
            {link.map((item, index) => (
              <Link key={item.name} href={item.url}>
                <li
                  className={`transform transition-all duration-500 delay-${index * 100
                    }`}
                  style={{
                    transform: isMenuOpen
                      ? "translateX(0)"
                      : "translateX(-20px)",
                    opacity: isMenuOpen ? 1 : 0,
                  }}
                >
                  <span
                    className="block text-gray-800 dark:text-white/80 hover:text-gray-600 dark:hover:text-white cursor-pointer transition-all duration-300 text-lg font-medium py-3 px-4 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 group"
                    onClick={toggleMenu}
                  >
                    {item.name}
                    <div className="w-0 h-0.5 bg-gray-800 dark:bg-white group-hover:w-full transition-all duration-300 mt-1"></div>
                  </span>
                </li>
              </Link>
            ))}
          </ul>

          {/* Mobile Social Icons */}
          <div className="mt-12 pt-6 border-t border-gray-200 dark:border-white/20">
            <p className="text-gray-500 dark:text-white/60 text-sm mb-4">
              Follow us
            </p>
            <ul className="flex items-center gap-4">
              {[
                { Icon: FaInstagram, href: "https://www.instagram.com/franklin_chang_08/" },
                { Icon: FaLinkedin, href: "https://www.linkedin.com/in/franklinsebastianfelix" },
                { Icon: FaGithub, href: "https://github.com/FranklinChang08" },
              ].map(({ Icon, href }, index) => (
                <li
                  key={index}
                  className={`transform transition-all duration-500 delay-${(index + 4) * 100
                    }`}
                  style={{
                    transform: isMenuOpen
                      ? "translateY(0)"
                      : "translateY(20px)",
                    opacity: isMenuOpen ? 1 : 0,
                  }}
                >
                  <Link
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-gray-100/80 dark:bg-white/10 backdrop-blur-sm border border-gray-300 dark:border-white/30 hover:bg-gray-200/80 dark:hover:bg-white/20 transition-all duration-300 hover:scale-110"
                  >
                    <Icon
                      className="text-gray-700 dark:text-white/80 hover:text-gray-900 dark:hover:text-white transition-colors duration-300"
                      size={22}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-100/50 dark:from-gray-900/50 to-transparent pointer-events-none"></div>
      </div>
    </>
  );
}

export default Navbar;
