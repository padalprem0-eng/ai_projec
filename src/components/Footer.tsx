/* ═══════════════════════════════════════════════════════════════════
   FOOTER — Minimal design with 3D social icons
   Features:
   - 3D social icons that rotate on hover (rotateY)
   - Gradient accent text
   - Back-to-top anchor
   - Clean minimal layout
   ═══════════════════════════════════════════════════════════════════ */

"use client";

import { motion } from "framer-motion";
import { Linkedin, Github, Mail, Phone, ArrowUp } from "lucide-react";

/* ─── Social icons data ───────────────────────────────────────── */
const footerSocials = [
  {
    name: "LinkedIn",
    icon: <Linkedin size={18} />,
    href: "https://linkedin.com/in/prem-padal-781121354",
    color: "#0077B5",
  },
  {
    name: "GitHub",
    icon: <Github size={18} />,
    href: "https://github.com/prempadal",
    color: "#fff",
  },
  {
    name: "Email",
    icon: <Mail size={18} />,
    href: "mailto:padalprem0@gmail.com",
    color: "#00d4ff",
  },
  {
    name: "Phone",
    icon: <Phone size={18} />,
    href: "tel:+917735225088",
    color: "#5e17eb",
  },
];

/* ─── Footer Component ────────────────────────────────────────── */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 px-6 border-t border-white/5">
      {/* Bottom glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(0,212,255,0.03) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left — Copyright */}
          <motion.div
            className="text-center md:text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
          >
            <p className="text-sm text-white/30">
              © {currentYear}{" "}
              <span className="gradient-text font-medium">Prem Padal</span>.
              All rights reserved.
            </p>
          </motion.div>

          {/* Center — 3D Social Icons */}
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              type: "spring",
              stiffness: 80,
              damping: 15,
              delay: 0.1,
            }}
          >
            {footerSocials.map((social, i) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg glass flex items-center justify-center text-white/40 hover:text-white transition-colors duration-300"
                whileHover={{
                  y: -4,
                  scale: 1.15,
                  rotateY: 180,
                  color: social.color,
                  boxShadow: `0 0 15px ${social.color}33`,
                }}
                whileTap={{ scale: 0.9 }}
                title={social.name}
                style={{ transformStyle: "preserve-3d" }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              >
                {social.icon}
              </motion.a>
            ))}
          </motion.div>

          {/* Right — Made with + Back to top */}
          <motion.div
            className="flex items-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              type: "spring",
              stiffness: 80,
              damping: 15,
              delay: 0.2,
            }}
          >
            <p className="text-xs text-white/20 font-mono">
              Made with <span className="text-red-400">♥</span> &{" "}
              <span className="text-cyan">Three.js</span>
            </p>

            <motion.a
              href="#hero"
              className="text-xs text-white/30 hover:text-cyan transition-colors font-mono flex items-center gap-1.5"
              whileHover={{ y: -2 }}
            >
              Back to top
              <ArrowUp size={12} />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
