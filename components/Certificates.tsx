"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const certificates = [
  {
    title: "AI Productivity & API Integration",
    issuer: "Hacktiv8",
    date: "2026",
    link: "/serti-3.pdf",
  },
  {
    title: "JavaScript Essentials 1",
    issuer: "Cisco Networking Academy",
    date: "2025",
    link: "/serti-1.pdf",
  },
  {
    title: "Operator Komputer Madya",
    issuer: "Kominfo — Digital Talent Scholarship",
    date: "2024",
    link: "/serti-2.pdf",
  },
];

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="py-24 relative overflow-hidden border-t border-border-color"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4"
          >
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary mb-3">
              04 / Credentials
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-foreground mb-4">
              Verified{" "}
              <span className="text-palette-gradient">certifications.</span>
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              Formal training and technical certifications across software
              development, computer operations, and AI-assisted workflows.
            </p>
          </motion.div>

          <div className="lg:col-span-8 divide-y divide-border-color border-y border-border-color">
            {certificates.map((cert, idx) => (
              <motion.a
                key={cert.title}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group hover:px-3 rounded-lg hover:bg-card-bg transition-all duration-200"
              >
                <div className="flex items-baseline gap-5">
                  <span className="font-mono text-xs text-text-secondary shrink-0">
                    {cert.date}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-text-secondary mt-0.5">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-text-secondary group-hover:text-foreground pl-12 sm:pl-0 transition-colors shrink-0">
                  <span>View PDF</span>
                  <ArrowUpRight
                    size={14}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
