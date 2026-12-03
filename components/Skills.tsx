"use client";

import { motion } from "framer-motion";

import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaPhp, FaLaravel, FaPython, 
  FaGithub, FaGitAlt, FaFigma, FaBootstrap, FaDatabase, FaVideo, FaMicrosoft
} from "react-icons/fa";
import { 
  SiTypescript, SiNextdotjs, SiTailwindcss, SiExpress, SiMysql, 
  SiFirebase, SiSupabase, SiVercel, SiPostman, SiCanva, SiCisco
} from "react-icons/si";
import { BsTerminalFill } from "react-icons/bs";

const skills = [
  { 
    category: "Frontend", 
    items: [
      { name: "HTML5", icon: FaHtml5 }, 
      { name: "CSS3", icon: FaCss3Alt }, 
      { name: "JavaScript", icon: FaJs }, 
      { name: "TypeScript", icon: SiTypescript }, 
      { name: "React", icon: FaReact }, 
      { name: "Next.js", icon: SiNextdotjs }, 
      { name: "Tailwind CSS", icon: SiTailwindcss }, 
      { name: "Bootstrap", icon: FaBootstrap }
    ] 
  },
  { 
    category: "Backend & Database", 
    items: [
      { name: "Node.js", icon: FaNodeJs }, 
      { name: "Express.js", icon: SiExpress }, 
      { name: "PHP", icon: FaPhp }, 
      { name: "Laravel", icon: FaLaravel }, 
      { name: "Python", icon: FaPython }, 
      { name: "MySQL", icon: SiMysql }, 
      { name: "Oracle", icon: FaDatabase }, 
      { name: "Firebase", icon: SiFirebase }, 
      { name: "Supabase", icon: SiSupabase }
    ] 
  },
  { 
    category: "Tools & Others", 
    items: [
      { name: "Git", icon: FaGitAlt }, 
      { name: "GitHub", icon: FaGithub }, 
      { name: "Vercel", icon: SiVercel }, 
      { name: "Postman", icon: SiPostman }, 
      { name: "Figma", icon: FaFigma }, 
      { name: "Canva", icon: SiCanva }, 
      { name: "CapCut", icon: FaVideo }, 
      { name: "Microsoft Office", icon: FaMicrosoft }, 
      { name: "Cisco", icon: SiCisco }, 
      { name: "Windows Terminal", icon: BsTerminalFill }
    ] 
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-light to-accent">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills.map((skillGroup, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 p-6 sm:p-8 rounded-2xl hover:shadow-[0_0_20px_rgba(217,199,163,0.15)] hover:bg-white/10 hover:border-primary/50 transition-all"
            >
              <h3 className="text-2xl font-semibold mb-6 text-foreground text-center">
                {skillGroup.category}
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {skillGroup.items.map((item, itemIdx) => {
                  const Icon = item.icon;
                  return (
                    <span
                      key={itemIdx}
                      className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary text-sm font-medium rounded-lg border border-primary/30 hover:bg-primary/20 hover:scale-105 hover:shadow-[0_4px_12px_rgba(128,14,19,0.15)] dark:hover:shadow-[0_4px_12px_rgba(217,199,163,0.15)] transition-all duration-300 cursor-default"
                    >
                      <Icon className="text-lg" />
                      {item.name}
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

