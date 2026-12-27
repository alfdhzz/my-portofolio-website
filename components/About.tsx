"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const disciplines = [
  {
    index: "01",
    title: "Software Engineering",
    detail:
      "Building reliable web applications end-to-end—from responsive interfaces to structured APIs, POS systems, and SQL databases.",
  },
  {
    index: "02",
    title: "AI-Assisted Development",
    detail:
      "Leveraging modern AI tools, coding workflows, and computer vision to accelerate development while keeping code clean and maintainable.",
  },
  {
    index: "03",
    title: "Streaming & Community",
    detail:
      "Going live as a streamer to share tech, projects, and interactive sessions—connecting directly with viewers and fellow builders.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 relative overflow-hidden border-t border-border-color"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-foreground mb-7">
              A bit about me
            </h2>

            <div className="space-y-5 text-base text-text-secondary leading-relaxed">
              <p>
                I am a{" "}
                <span className="text-foreground font-medium">
                  Software Engineer
                </span>{" "}
                and Informatics Engineering student at{" "}
                <span className="text-foreground font-medium">
                  Universitas Bani Saleh Bekasi
                </span>{" "}
                focused on{" "}
                <span className="text-foreground font-medium">
                  AI-Assisted Development
                </span>{" "}
                and building real-world web applications end-to-end.
              </p>
              <p>
                From point-of-sale systems and school learning trackers to
                corporate profiles and computer-vision apps, I ship products
                using JavaScript, TypeScript, React, Next.js, PHP, Python, and
                SQL. Outside of engineering, I am also active as a{" "}
                <span className="text-foreground font-medium">streamer</span>.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-border-color flex flex-wrap items-center gap-4">
              <a
                href="https://wa.me/6287804054071?text=Halo%20Alif%2C%20saya%20tertarik%20untuk%20mengajak%20kerja%20sama%20%2F%20kolaborasi%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-palette-gradient text-background text-sm font-medium rounded-lg hover:opacity-90 transition-all group"
              >
                <FaWhatsapp size={17} className="text-emerald-600 dark:text-emerald-700" />
                <span>Collaborate: 0878-0405-4071</span>
                <ArrowUpRight
                  size={15}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>
              <span className="text-xs text-text-secondary">
                Open for internships &amp; client work
              </span>
            </div>
          </motion.div>

          {/* Right Architectural Spec Rows */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="divide-y divide-border-color border-y border-border-color">
              {disciplines.map((item) => (
                <div
                  key={item.index}
                  className="py-6 group"
                >
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground mb-1.5 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
