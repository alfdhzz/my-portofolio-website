"use client";

import { motion } from "framer-motion";
import type { ComponentType } from "react";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaPhp,
  FaLaravel,
  FaGithub,
  FaGitAlt,
  FaBootstrap,
  FaDatabase,
  FaVideo,
} from "react-icons/fa";
import {
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiExpress,
  SiMysql,
  SiFirebase,
  SiSupabase,
  SiVercel,
  SiPostman,
  SiCanva,
  SiCisco,
} from "react-icons/si";
import { BsTerminalFill } from "react-icons/bs";

/* Multi-color official brand SVGs */
function PythonBrandIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} width="1em" height="1em" aria-hidden="true">
      <path
        fill="#3776AB"
        d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.402 3.35-3.402h5.766s3.24.052 3.24-3.131V3.202S18.28 0 11.914 0zm-3.2 1.85c.578 0 1.046.468 1.046 1.045 0 .578-.468 1.046-1.046 1.046a1.045 1.045 0 0 1 0-2.09z"
      />
      <path
        fill="#FFD43B"
        d="M12.086 24c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121S24 18.211 24 12.031c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.402-3.35 3.402H9.451s-3.24-.052-3.24 3.131v5.327S5.72 24 12.086 24zm3.2-1.85a1.045 1.045 0 0 1 0-2.091c.578 0 1.046.468 1.046 1.046 0 .577-.468 1.045-1.046 1.045z"
      />
    </svg>
  );
}

function FigmaBrandIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 38 57" className={className} width="1em" height="1em" aria-hidden="true">
      <path fill="#1ABCFE" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
      <path fill="#0ACF83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
      <path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
      <path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
      <path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
    </svg>
  );
}

function MicrosoftBrandIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 23 23" className={className} width="1em" height="1em" aria-hidden="true">
      <rect x="1" y="1" width="10" height="10" fill="#F25022" />
      <rect x="12" y="1" width="10" height="10" fill="#7FBA00" />
      <rect x="1" y="12" width="10" height="10" fill="#00A4EF" />
      <rect x="12" y="12" width="10" height="10" fill="#FFB900" />
    </svg>
  );
}

type SkillItem = {
  name: string;
  icon: ComponentType<{ className?: string }>;
  color: string;
};

const skills: { category: string; note: string; items: SkillItem[] }[] = [
  {
    category: "Frontend",
    note: "Component architecture, styling systems & responsive UI",
    items: [
      { name: "HTML5", icon: FaHtml5, color: "text-[#E34F26]" },
      { name: "CSS3", icon: FaCss3Alt, color: "text-[#1572B6]" },
      { name: "JavaScript", icon: FaJs, color: "text-[#EAB308] dark:text-[#F7DF1E]" },
      { name: "TypeScript", icon: SiTypescript, color: "text-[#3178C6]" },
      { name: "React", icon: FaReact, color: "text-[#0891B2] dark:text-[#61DAFB]" },
      { name: "Next.js", icon: SiNextdotjs, color: "text-[#000000] dark:text-[#FFFFFF]" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-[#06B6D4] dark:text-[#38BDF8]" },
      { name: "Bootstrap", icon: FaBootstrap, color: "text-[#7952B3] dark:text-[#8B5CF6]" },
    ],
  },
  {
    category: "Backend & Data",
    note: "Server runtimes, APIs, relational & cloud databases",
    items: [
      { name: "Node.js", icon: FaNodeJs, color: "text-[#339933] dark:text-[#5FA04E]" },
      { name: "Express.js", icon: SiExpress, color: "text-[#000000] dark:text-[#FFFFFF]" },
      { name: "PHP", icon: FaPhp, color: "text-[#6167A8] dark:text-[#8993BE]" },
      { name: "Laravel", icon: FaLaravel, color: "text-[#FF2D20]" },
      { name: "Python", icon: PythonBrandIcon, color: "" },
      { name: "MySQL", icon: SiMysql, color: "text-[#00758F] dark:text-[#5299C7]" },
      { name: "Oracle", icon: FaDatabase, color: "text-[#F80000]" },
      { name: "Firebase", icon: SiFirebase, color: "text-[#F57C00] dark:text-[#FFCA28]" },
      { name: "Supabase", icon: SiSupabase, color: "text-[#10B981] dark:text-[#3ECF8E]" },
    ],
  },
  {
    category: "Tools & Workflow",
    note: "Version control, deployment, API testing & design suites",
    items: [
      { name: "Git", icon: FaGitAlt, color: "text-[#F05032]" },
      { name: "GitHub", icon: FaGithub, color: "text-[#181717] dark:text-[#FFFFFF]" },
      { name: "Vercel", icon: SiVercel, color: "text-[#000000] dark:text-[#FFFFFF]" },
      { name: "Postman", icon: SiPostman, color: "text-[#FF6C37]" },
      { name: "Figma", icon: FigmaBrandIcon, color: "" },
      { name: "Canva", icon: SiCanva, color: "text-[#00C4CC]" },
      { name: "CapCut", icon: FaVideo, color: "text-[#121212] dark:text-[#FFFFFF]" },
      { name: "Microsoft Office", icon: MicrosoftBrandIcon, color: "" },
      { name: "Cisco", icon: SiCisco, color: "text-[#049FD9] dark:text-[#1BA0D7]" },
      { name: "Windows Terminal", icon: BsTerminalFill, color: "text-[#0078D4] dark:text-[#4CC2FF]" },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 relative overflow-hidden border-t border-border-color"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14"
        >
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary mb-3">
              02 / Stack &amp; Tooling
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-foreground">
              Technologies I{" "}
              <span className="text-palette-gradient">build with.</span>
            </h2>
          </div>
          <p className="font-mono text-xs text-text-secondary uppercase tracking-wider">
            27 Tools Across 3 Layers
          </p>
        </motion.div>

        <div className="divide-y divide-border-color border-y border-border-color">
          {skills.map((skillGroup, idx) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              <div className="lg:col-span-4">
                <div className="flex items-baseline gap-3 mb-1.5">
                  <span className="font-mono text-xs text-text-secondary">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {skillGroup.category}
                  </h3>
                </div>
                <p className="text-sm text-text-secondary pl-7">
                  {skillGroup.note}
                </p>
              </div>

              <div className="lg:col-span-8 flex flex-wrap gap-2.5">
                {skillGroup.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <span
                      key={item.name}
                      className="inline-flex items-center gap-2.5 px-3.5 py-2 bg-card-bg backdrop-blur-sm text-foreground text-sm font-medium rounded-lg border border-card-border hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-200 cursor-default"
                    >
                      <Icon className={`text-[17px] shrink-0 ${item.color}`} />
                      <span>{item.name}</span>
                    </span>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
