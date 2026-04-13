/* ═══════════════════════════════════════════════════════════════════
   SCROLL PROGRESS — 3D Data Orb on the Side
   Features:
   - Small glowing orb on the right side of the screen
   - Fills/scales based on scroll progress
   - Gradient from cyan to purple
   - Percentage label below orb
   - Hidden on mobile to save space
   ═══════════════════════════════════════════════════════════════════ */

"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(scrollPercent);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="scroll-progress hidden md:flex">
      {/* Glowing data orb — scales with scroll */}
      <motion.div
        className="relative w-8 h-8 rounded-full flex items-center justify-center"
        style={{
          background: `conic-gradient(from 0deg, #00d4ff ${progress * 3.6}deg, rgba(255,255,255,0.05) ${progress * 3.6}deg)`,
          boxShadow:
            progress > 5
              ? `0 0 ${10 + progress * 0.2}px rgba(0,212,255,${0.1 + progress * 0.003})`
              : "none",
        }}
        animate={{
          scale: 0.8 + progress * 0.003,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {/* Inner dot */}
        <div
          className="w-5 h-5 rounded-full bg-[#0a0a0a] flex items-center justify-center"
        >
          <span className="text-[8px] font-mono text-cyan/60">
            {Math.round(progress)}
          </span>
        </div>
      </motion.div>

      {/* Vertical track line */}
      <div className="w-[2px] h-20 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="w-full bg-gradient-to-b from-cyan to-purple rounded-full"
          style={{ height: `${progress}%` }}
        />
      </div>
    </div>
  );
}
