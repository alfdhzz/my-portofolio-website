"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Send } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP_COLLAB_URL =
  "https://wa.me/6287804054071?text=Halo%20Alif%2C%20saya%20tertarik%20untuk%20mengajak%20kerja%20sama%20%2F%20kolaborasi%20project.";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/liipp1017@gmail.com",
        {
          method: "POST",
          body: formData,
        }
      );

      if (response.ok) {
        setIsSuccess(true);
        form.reset();
        setTimeout(() => setIsSuccess(false), 5000);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 relative overflow-hidden border-t border-border-color"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Editorial Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-text-secondary mb-3">
                05 / Contact
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.15] text-foreground mb-5">
                Start a project or{" "}
                <span className="text-palette-gradient">
                  collaborate together.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed mb-9">
                Available for software engineering internships, custom website
                builds, and developer collaborations. Reach out directly via
                WhatsApp for the fastest response.
              </p>

              <div className="divide-y divide-border-color border-y border-border-color mb-8">
                <div className="py-4 flex items-center justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                    WhatsApp
                  </span>
                  <a
                    href={WHATSAPP_COLLAB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary transition-colors group"
                  >
                    <FaWhatsapp className="text-[#25D366]" size={16} />
                    <span>0878-0405-4071</span>
                    <ArrowUpRight
                      size={14}
                      className="text-text-secondary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </a>
                </div>

                <div className="py-4 flex items-center justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                    Email
                  </span>
                  <a
                    href="mailto:liipp1017@gmail.com"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary transition-colors group"
                  >
                    <span>liipp1017@gmail.com</span>
                    <ArrowUpRight
                      size={14}
                      className="text-text-secondary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </a>
                </div>

                <div className="py-4 flex items-center justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                    Base
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    Bekasi, West Java, ID
                  </span>
                </div>
              </div>
            </div>

            <div>
              <a
                href={WHATSAPP_COLLAB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-palette-gradient text-background text-sm font-medium hover:opacity-90 transition-all group"
              >
                <FaWhatsapp size={18} className="text-emerald-600 dark:text-emerald-700" />
                <span>Chat via WhatsApp</span>
                <ArrowUpRight
                  size={16}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>
            </div>
          </motion.div>

          {/* Right Minimal Inquiry Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="lg:col-span-7 bg-card-bg backdrop-blur-xl border border-card-border p-6 sm:p-8 rounded-2xl"
          >
            <input
              type="hidden"
              name="_subject"
              value="New inquiry from AFY Portfolio!"
            />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />

            <div className="font-mono text-xs uppercase tracking-wider text-text-secondary mb-6">
              Direct Email Inquiry
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
              <div>
                <label
                  htmlFor="name"
                  className="block font-mono text-xs uppercase tracking-wider text-text-secondary mb-2"
                >
                  Name / Organization
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-primary transition-colors text-sm text-foreground placeholder:text-text-secondary/50"
                  placeholder="Raka Pradipta / Taktis Studio"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block font-mono text-xs uppercase tracking-wider text-text-secondary mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-primary transition-colors text-sm text-foreground placeholder:text-text-secondary/50"
                  placeholder="raka@company.com"
                />
              </div>
            </div>

            <div className="mb-5">
              <label
                htmlFor="subject"
                className="block font-mono text-xs uppercase tracking-wider text-text-secondary mb-2"
              >
                Scope
              </label>
              <input
                type="text"
                id="subject"
                name="topic"
                required
                className="w-full px-4 py-3 rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-primary transition-colors text-sm text-foreground placeholder:text-text-secondary/50"
                placeholder="Web Application / Company Profile / Internship"
              />
            </div>

            <div className="mb-6">
              <label
                htmlFor="message"
                className="block font-mono text-xs uppercase tracking-wider text-text-secondary mb-2"
              >
                Project Brief
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full px-4 py-3 rounded-lg border border-card-border bg-background/50 focus:outline-none focus:border-primary transition-colors text-sm text-foreground resize-none placeholder:text-text-secondary/50"
                placeholder="Share a short overview of the goals, timeline, or role..."
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full sm:w-auto px-6 py-3.5 inline-flex items-center justify-center gap-2 text-sm font-medium rounded-lg transition-all cursor-pointer ${
                isSuccess
                  ? "bg-emerald-600 text-white"
                  : "bg-foreground text-background hover:opacity-90"
              } ${isSubmitting ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              {isSubmitting ? (
                "Sending..."
              ) : isSuccess ? (
                "Inquiry Sent"
              ) : (
                <>
                  <span>Send Inquiry</span>
                  <Send size={15} />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
