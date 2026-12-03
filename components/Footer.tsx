import { Mail } from "lucide-react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-color py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 text-center sm:text-left">
          <span className="font-display text-lg font-bold tracking-tight text-foreground">
            AFY<span className="text-text-secondary">.</span>
          </span>
          <span className="hidden sm:inline-block h-3.5 w-px bg-border-color" />
          <p className="font-mono text-xs text-text-secondary">
            © {currentYear} Alif Fajdhan Yudhistiro — Bekasi, Indonesia
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <a
            href="https://github.com/alfdhzz"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 text-text-secondary hover:text-foreground transition-colors"
          >
            <FaGithub size={18} />
          </a>
          <a
            href="https://linkedin.com/in/alif-fajdhan-yudhistiro-922487351"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 text-text-secondary hover:text-[#0A66C2] transition-colors"
          >
            <FaLinkedin size={18} />
          </a>
          <a
            href="https://instagram.com/alfdhzz_"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="p-2 text-text-secondary hover:text-[#E4405F] transition-colors"
          >
            <FaInstagram size={18} />
          </a>
          <a
            href="https://tiktok.com/@alfdhzz_"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
            className="p-2 text-text-secondary hover:text-foreground transition-colors"
          >
            <FaTiktok size={17} />
          </a>
          <a
            href="https://wa.me/6287804054071?text=Halo%20Alif%2C%20saya%20tertarik%20untuk%20mengajak%20kerja%20sama%20%2F%20kolaborasi%20project."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Collaboration"
            className="p-2 text-text-secondary hover:text-[#25D366] transition-colors"
          >
            <FaWhatsapp size={18} />
          </a>
          <a
            href="mailto:liipp1017@gmail.com"
            aria-label="Email"
            className="p-2 text-text-secondary hover:text-foreground transition-colors"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
