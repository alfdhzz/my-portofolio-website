"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-28 pb-16 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-card-border bg-card-bg backdrop-blur-sm mb-7"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-mono text-xs tracking-wide text-text-secondary">
                Available for Internship &amp; Freelance Projects
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-display text-4xl sm:text-5xl md:text-[64px] font-semibold tracking-[-0.035em] leading-[1.06] mb-6 text-foreground"
            >
              Alif Fajdhan{" "}
              <span className="text-palette-gradient block sm:inline">
                Yudhistiro.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-base sm:text-lg text-text-secondary max-w-xl leading-relaxed mb-9 font-normal"
            >
              Informatics Engineering undergraduate at Universitas Bani Saleh
              building clean, fast, and practical web applications across modern
              frontend interfaces and backend systems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10"
            >
              <a
                href="#projects"
                className="px-6 py-3.5 inline-flex items-center justify-center gap-2 text-sm font-medium text-background bg-palette-gradient hover:opacity-90 rounded-lg transition-all group"
              >
                Selected Work
                <ArrowDownRight
                  size={17}
                  className="group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform"
                />
              </a>
              <a
                href="/cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 inline-flex items-center justify-center gap-2 text-sm font-medium text-foreground bg-card-bg border border-card-border hover:border-primary/40 rounded-lg transition-all backdrop-blur-sm"
              >
                <Download size={16} />
                Curriculum Vitae
              </a>
            </motion.div>

            {/* Architectural Meta Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="pt-7 border-t border-border-color flex flex-wrap items-center justify-between gap-6"
            >
              <div className="flex items-center gap-8">
                <div>
                  <div className="font-mono text-xs text-text-secondary uppercase tracking-wider">
                    Role
                  </div>
                  <div className="text-sm font-medium text-foreground mt-0.5">
                    Fullstack Developer
                  </div>
                </div>
                <div>
                  <div className="font-mono text-xs text-text-secondary uppercase tracking-wider">
                    Shipped
                  </div>
                  <div className="text-sm font-medium text-foreground mt-0.5">
                    08 Live Projects
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/alfdhzz"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-lg border border-card-border bg-card-bg text-text-secondary hover:text-foreground hover:border-primary/40 transition-colors"
                >
                  <FaGithub size={17} />
                </a>
                <a
                  href="https://linkedin.com/in/alif-fajdhan-yudhistiro-922487351"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-lg border border-card-border bg-card-bg text-text-secondary hover:text-foreground hover:border-primary/40 transition-colors"
                >
                  <FaLinkedin size={17} />
                </a>
                <a
                  href="https://wa.me/6287804054071?text=Halo%20Alif%2C%20saya%20tertarik%20untuk%20mengajak%20kerja%20sama%20%2F%20kolaborasi%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="p-2.5 rounded-lg border border-card-border bg-card-bg text-text-secondary hover:text-foreground hover:border-primary/40 transition-colors"
                >
                  <FaWhatsapp size={17} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Editorial Framed Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-[340px] sm:max-w-[370px]">
              <div className="p-2.5 rounded-2xl bg-card-bg border border-card-border backdrop-blur-md shadow-[0_20px_50px_var(--shadow-color)]">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[#1A1A1A]">
                  <img
                    src="/profile-alif.jpeg"
                    alt="Alif Fajdhan Yudhistiro"
                    className="w-full h-full object-cover grayscale-[18%] contrast-[1.03] hover:grayscale-0 transition-all duration-700"
                  />
                </div>
                <div className="pt-3 px-1 flex items-center justify-between font-mono text-[11px] text-text-secondary uppercase tracking-wider">
                  <span>Alif F. Yudhistiro</span>
                  <span>Informatics Eng.</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
