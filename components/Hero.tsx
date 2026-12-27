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
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="text-base text-text-secondary mb-5"
            >
              Software Engineer · AI-Assisted Development · Streamer
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-display text-4xl sm:text-5xl md:text-[64px] font-bold tracking-[-0.03em] leading-[1.05] mb-6 text-foreground"
            >
              Alif Fajdhan Yudhistiro
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-base sm:text-lg text-text-secondary max-w-xl leading-relaxed mb-9 font-normal"
            >
              Informatics Engineering undergraduate at Universitas Bani Saleh
              building practical web software with AI-assisted workflows—and
              going live as a streamer. Open to internships, freelance projects,
              and collaborations.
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
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                <div>
                  <div className="text-xs text-text-secondary">
                    Role
                  </div>
                  <div className="text-sm font-medium text-foreground mt-0.5">
                    Software Engineer &amp; Streamer
                  </div>
                </div>
                <div>
                  <div className="text-xs text-text-secondary">
                    Focus
                  </div>
                  <div className="text-sm font-medium text-foreground mt-0.5">
                    AI-Assisted Development
                  </div>
                </div>
                <div>
                  <div className="text-xs text-text-secondary">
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
                    className="w-full h-full object-cover object-[50%_72%] grayscale-[10%] contrast-[1.02] hover:grayscale-0 transition-[filter] duration-700"
                  />
                </div>
                <div className="pt-3 px-1 flex items-center justify-between text-[11px] text-text-secondary">
                  <span>Alif F. Yudhistiro</span>
                  <span>Software Engineer</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
