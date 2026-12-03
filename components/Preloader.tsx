"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1100);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isLoading]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#121212] flex flex-col justify-between p-8 sm:p-12 overflow-hidden"
        >
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-[#696969]">
            <span>AFY — Portfolio</span>
            <span>Bekasi, ID</span>
          </div>

          <div className="my-auto">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-mono text-xs uppercase tracking-[0.2em] text-[#A8A8A8] mb-3"
            >
              Fullstack Web Developer
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#E3E3E3]"
            >
              Alif Fajdhan Yudhistiro
            </motion.h2>
          </div>

          <div className="w-full h-px bg-[#3E3E3E] overflow-hidden">
            <motion.div
              className="h-full bg-[#E3E3E3]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.95, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
