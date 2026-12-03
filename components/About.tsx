"use client";

import { motion } from "framer-motion";
import { Code, Server, Cpu, Rocket } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function About() {
  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="text-palette-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-palette-bar mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex-1 space-y-6 text-lg text-text-secondary leading-relaxed font-light"
          >
            <p>
              I am an Informatics Engineering student at Universitas Bani Saleh Bekasi with a strong ambition to become a <span className="text-primary font-medium">fullstack web developer</span>. I focus on building modern, scalable, and user-centered web applications that deliver real value.
            </p>
            <p>
              I am currently developing my skills across both frontend and backend technologies, including HTML, CSS, JavaScript, Tailwind CSS, Bootstrap, React, Next.js, Node.js, and PHP. I enjoy transforming ideas into functional applications, from designing intuitive user interfaces to building efficient backend systems.
            </p>
            <p>
              In my learning process, I leverage <span className="text-primary font-medium">AI-assisted development</span> tools to enhance productivity, improve code quality, and accelerate problem-solving. I am continuously strengthening my fundamentals through hands-on projects and practical implementation.
            </p>
            <p>
              I am highly driven to grow, collaborate, and contribute to impactful projects as a future fullstack web developer.
            </p>
            
            <div className="flex flex-wrap items-center gap-3 mt-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-card-bg backdrop-blur-sm text-primary font-medium rounded-lg border border-card-border shadow-sm text-base">
                <Rocket size={18} />
                Open to internships & collaborations
              </div>
              <a
                href="https://wa.me/6287804054071?text=Halo%20Alif%2C%20saya%20tertarik%20untuk%20mengajak%20kerja%20sama%20%2F%20kolaborasi%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-palette-gradient text-background font-medium rounded-lg hover:opacity-90 transition-all shadow-[0_0_16px_var(--shadow-color)] text-base"
              >
                <FaWhatsapp size={18} />
                WhatsApp: 0878-0405-4071
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full"
          >
            {[
              {
                icon: <Code className="text-primary mb-4 group-hover:scale-110 transition-transform duration-300" size={32} />,
                title: "Frontend",
                desc: "Building responsive, accessible, and dynamic user interfaces.",
              },
              {
                icon: <Server className="text-primary mb-4 group-hover:scale-110 transition-transform duration-300" size={32} />,
                title: "Backend",
                desc: "Developing robust APIs and efficient server-side logic.",
              },
              {
                icon: <Cpu className="text-primary mb-4 group-hover:scale-110 transition-transform duration-300" size={32} />,
                title: "AI-Assisted",
                desc: "Leveraging modern AI tools to accelerate development.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`p-6 bg-card-bg backdrop-blur-md border border-card-border rounded-2xl hover:border-primary/50 hover:shadow-[0_0_20px_var(--shadow-color)] transition-all group ${
                  idx === 2 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                {item.icon}
                <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-text-secondary">{item.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
