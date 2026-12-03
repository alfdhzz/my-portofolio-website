"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggle } from "./ThemeToggle";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Profile", href: "#about" },
    { name: "Stack", href: "#skills" },
    { name: "Work", href: "#projects" },
    { name: "Credentials", href: "#certificates" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 transition-all duration-300">
      <div
        className={`max-w-6xl mx-auto flex items-center justify-between transition-all duration-300 rounded-full px-5 ${
          scrolled
            ? "py-2.5 bg-background/80 backdrop-blur-xl border border-card-border shadow-[0_8px_32px_var(--shadow-color)]"
            : "py-3 bg-background/40 backdrop-blur-md border border-transparent"
        }`}
      >
        <Link
          href="#home"
          className="flex items-center gap-2.5 group"
        >
          <span className="font-display text-lg font-bold tracking-tight text-foreground">
            AFY<span className="text-text-secondary">.</span>
          </span>
          <span className="hidden sm:inline-block h-3.5 w-px bg-border-color" />
          <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-wider text-text-secondary">
            Bekasi, ID
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-text-secondary hover:text-foreground transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-background bg-palette-gradient hover:opacity-90 rounded-full transition-all"
          >
            Let&apos;s Talk
            <ArrowUpRight size={15} />
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-2.5">
          <ThemeToggle />
          <button
            className="text-foreground p-2 hover:text-primary transition-colors cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="max-w-6xl mx-auto mt-2 rounded-2xl bg-background/95 backdrop-blur-xl border border-card-border shadow-xl md:hidden overflow-hidden"
          >
            <div className="flex flex-col py-4 px-5 gap-1">
              {navLinks.map((link, idx) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between py-2.5 text-base font-medium text-text-secondary hover:text-foreground border-b border-border-color/60 last:border-none transition-colors"
                >
                  <span>{link.name}</span>
                  <span className="font-mono text-xs text-text-secondary/60">
                    0{idx + 1}
                  </span>
                </Link>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3 mt-3 text-sm font-medium text-background bg-palette-gradient rounded-full"
              >
                Let&apos;s Talk
                <ArrowUpRight size={15} />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
