"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "Coffee Space POS",
    category: "Point of Sale System",
    description:
      "A modern web-based Point of Sale (POS) and cash drawer management system for coffee shops, featuring smart shorthand search, custom coffee modifiers, and shift Z-reports.",
    image: "/project-coffespace.png",
    tags: ["JavaScript", "Vite", "Tailwind CSS"],
    liveUrl: "https://coffespace-pos.vercel.app",
    githubUrl: "https://github.com/alfdhzz/coffespace-pos",
    featured: true,
  },
  {
    title: "ErgoVision AI",
    category: "Computer Vision Web App",
    description:
      "A real-time sitting posture and eye-strain monitoring web application powered by Computer Vision, featuring front/side slouch detection, dynamic ergonomic scoring, and privacy-first processing.",
    image: "/project-ergovision.png",
    tags: ["Python", "FastAPI", "YOLOv11", "OpenCV"],
    liveUrl: "https://ergovision-ai-beige.vercel.app",
    githubUrl: "https://github.com/alfdhzz/ergovision-ai",
    featured: true,
  },
  {
    title: "Naka Weding",
    category: "Interactive Invitation",
    description:
      "An interactive digital wedding invitation platform crafted with an airy architectural aesthetic, featuring personalized guest greetings, event schedules, gallery, digital gifts, and RSVP.",
    image: "/project-nakaweding.png",
    tags: ["HTML5", "JavaScript", "Tailwind CSS"],
    liveUrl: "https://naka-weding.vercel.app",
    githubUrl: "https://github.com/alfdhzz/naka-weding",
  },
  {
    title: "OpenSky Weather",
    category: "Forecast Dashboard",
    description:
      "A modern, real-time weather forecasting web application featuring 24-hour predictions, 5-day forecasts, atmospheric metrics, and dynamic weather condition updates.",
    image: "/project-opensky.png",
    tags: ["React", "Next.js", "Tailwind CSS", "API"],
    liveUrl: "https://opensky-weather.vercel.app",
    githubUrl: "https://github.com/alfdhzz",
  },
  {
    title: "Taktis Digital",
    category: "Agency Landing Page",
    description:
      "A modern digital agency landing page offering company profile development, custom web applications, and scalable IT project solutions built with clean code and high performance.",
    image: "/project-taktis.png",
    tags: ["React", "Next.js", "Tailwind CSS"],
    liveUrl: "https://www.taktisdigital.my.id",
    githubUrl: "https://github.com/alfdhzz",
  },
  {
    title: "Ngaji Yuk! — SDI Bani Saleh",
    category: "EdTech Platform",
    description:
      "An educational platform for Quran learning and Tahfidz memorization tracking at SD Islam Labschool Bani Saleh, featuring automated report cards and structured daily monitoring.",
    image: "/project-ngajiyuk.png",
    tags: ["PHP", "MySQL", "JavaScript"],
    liveUrl: "https://ngajiyuk.sdilbanisalehsetu.com",
    githubUrl: "https://github.com/alfdhzz",
  },
  {
    title: "PT Alberio Pratama Abadi",
    category: "Corporate Profile",
    description:
      "A modern, responsive corporate website built for PT Alberio Pratama Abadi, featuring a custom welcome screen, company profile, and dark/light mode support.",
    image: "/project-alberio.png",
    tags: ["React", "Next.js", "Tailwind CSS"],
    liveUrl: "https://alberiopratamaabadi.com/",
    githubUrl: "https://github.com/alfdhzz",
  },
  {
    title: "Sports Garage E-Commerce",
    category: "Online Storefront",
    description:
      "A full-featured sports equipment e-commerce platform with IDR currency formatting, user top-up balance, checkout system, and admin sales analytics.",
    image: "/project-sports.png",
    tags: ["React", "Next.js", "Tailwind CSS", "Supabase"],
    liveUrl: "https://sports-garage-ecommerce.vercel.app/",
    githubUrl: "https://github.com/alfdhzz",
  },
];

export default function Projects() {
  const featuredProjects = projects.slice(0, 2);
  const archiveProjects = projects.slice(2);

  return (
    <section
      id="projects"
      className="py-24 relative overflow-hidden border-t border-border-color"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14"
        >
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary mb-3">
              03 / Selected Work (0{projects.length})
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-foreground">
              Shipped web{" "}
              <span className="text-palette-gradient">applications.</span>
            </h2>
          </div>

          <a
            href="https://github.com/alfdhzz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-text-secondary hover:text-foreground transition-colors group"
          >
            <span>GitHub Archive</span>
            <ArrowUpRight
              size={15}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </a>
        </motion.div>

        {/* Featured 2-Column Flagship Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {featuredProjects.map((project, idx) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-card-bg backdrop-blur-md border border-card-border rounded-2xl p-4 sm:p-5 hover:border-primary/40 transition-all duration-300 group flex flex-col"
            >
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative aspect-[16/10] rounded-xl overflow-hidden border border-border-color bg-[#181818] mb-5"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                />
              </a>

              <div className="px-1 flex flex-col flex-grow">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-text-secondary mb-2">
                  <span>
                    0{idx + 1} — {project.category}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-primary/10 text-foreground">
                    Featured
                  </span>
                </div>

                <h3 className="font-display text-2xl font-semibold text-foreground mb-2.5">
                  {project.title}
                </h3>

                <p className="text-sm text-text-secondary leading-relaxed mb-5 flex-grow">
                  {project.description}
                </p>

                <div className="pt-4 border-t border-border-color flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] px-2.5 py-1 rounded border border-border-color text-text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-foreground transition-colors"
                    >
                      <FaGithub size={14} />
                      <span>Code</span>
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:text-primary transition-colors group/link"
                    >
                      <span>Live Site</span>
                      <ArrowUpRight
                        size={14}
                        className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Remaining Projects 3-Column Structured Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {archiveProjects.map((project, idx) => {
            const indexNumber = idx + 3;
            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.07 }}
                className="bg-card-bg backdrop-blur-md border border-card-border rounded-xl p-4 hover:border-primary/40 transition-all duration-300 group flex flex-col"
              >
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block relative aspect-[16/10] rounded-lg overflow-hidden border border-border-color bg-[#181818] mb-4"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </a>

                <div className="flex flex-col flex-grow">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-text-secondary mb-1.5">
                    0{indexNumber} — {project.category}
                  </div>

                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                    {project.title}
                  </h3>

                  <p className="text-sm text-text-secondary leading-relaxed mb-4 flex-grow">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] px-2 py-0.5 rounded border border-border-color text-text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3.5 border-t border-border-color flex items-center justify-between">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:text-primary transition-colors"
                    >
                      <span>Visit Site</span>
                      <ArrowUpRight size={14} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-foreground transition-colors"
                    >
                      <FaGithub size={14} />
                      <span>Source</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
