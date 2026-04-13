/* ═══════════════════════════════════════════════════════════════════
   NAVBAR — Sticky glassmorphic navigation bar
   Features:
   - 3D rotating cube logo on hover
   - Smooth mobile slide-in menu with micro-interactions
   - Glassmorphism effect on scroll
   ═══════════════════════════════════════════════════════════════════ */

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ─── Navigation Links ────────────────────────────────────────── */
const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

/* ─── 3D Rotating Cube Logo Component ─────────────────────────── 
   A CSS-only 3D cube that rotates on hover. Uses preserve-3d 
   and perspective to create depth. Each face is a square 
   colored with the accent gradient. */
function RotatingCube() {
  return (
    <motion.div
      className="relative w-8 h-8 mr-2"
      style={{ perspective: 200 }}
      whileHover={{ scale: 1.15 }}
    >
      <motion.div
        className="w-full h-full relative"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateX: 360, rotateY: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        {/* Front face */}
        <div
          className="absolute inset-0 rounded-md border border-cyan/40"
          style={{
            transform: "translateZ(16px)",
            background:
              "linear-gradient(135deg, rgba(0,212,255,0.15), rgba(94,23,235,0.15))",
          }}
        />
        {/* Back face */}
        <div
          className="absolute inset-0 rounded-md border border-purple/40"
          style={{
            transform: "rotateY(180deg) translateZ(16px)",
            background:
              "linear-gradient(135deg, rgba(94,23,235,0.15), rgba(0,212,255,0.15))",
          }}
        />
        {/* Right face */}
        <div
          className="absolute inset-0 rounded-md border border-cyan/30"
          style={{
            transform: "rotateY(90deg) translateZ(16px)",
            background: "rgba(0,212,255,0.08)",
          }}
        />
        {/* Left face */}
        <div
          className="absolute inset-0 rounded-md border border-purple/30"
          style={{
            transform: "rotateY(-90deg) translateZ(16px)",
            background: "rgba(94,23,235,0.08)",
          }}
        />
        {/* Top face */}
        <div
          className="absolute inset-0 rounded-md border border-cyan/20"
          style={{
            transform: "rotateX(90deg) translateZ(16px)",
            background: "rgba(0,212,255,0.06)",
          }}
        />
        {/* Bottom face */}
        <div
          className="absolute inset-0 rounded-md border border-purple/20"
          style={{
            transform: "rotateX(-90deg) translateZ(16px)",
            background: "rgba(94,23,235,0.06)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}

/* ─── Main Navbar Component ───────────────────────────────────── */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  /* Track scroll to toggle glass effect */
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.3 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "glass-strong py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo — 3D rotating cube + name */}
          <motion.a
            href="#hero"
            className="flex items-center text-xl font-bold tracking-tight"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RotatingCube />
            <span className="gradient-text">PP</span>
            <span className="text-white/50 ml-1.5 font-light text-sm hidden sm:inline">
              / portfolio
            </span>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.5 + i * 0.1,
                  type: "spring",
                  stiffness: 100,
                }}
                className="relative px-4 py-2 text-sm text-white/60 hover:text-white transition-colors duration-300 group"
                whileHover={{ y: -2 }}
              >
                {link.name}
                {/* Animated underline on hover */}
                <motion.span
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-gradient-to-r from-cyan to-purple rounded-full"
                  initial={{ width: 0 }}
                  whileHover={{ width: "60%" }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
            {/* CTA button */}
            <motion.a
              href="#contact"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, type: "spring" }}
              className="ml-3 px-5 py-2 text-sm rounded-full bg-gradient-to-r from-cyan to-purple text-white font-medium hover:shadow-[0_0_25px_rgba(0,212,255,0.4)] transition-shadow duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Let&apos;s Talk
            </motion.a>
          </div>

          {/* Mobile Hamburger Button */}
          <motion.button
            className="md:hidden relative w-10 h-10 flex items-center justify-center"
            onClick={() => setMobileOpen(!mobileOpen)}
            whileTap={{ scale: 0.9 }}
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-1.5 w-6">
              <motion.span
                className="block h-[2px] bg-white rounded-full origin-left"
                animate={
                  mobileOpen
                    ? { rotate: 45, y: 0, width: "100%" }
                    : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="block h-[2px] bg-white rounded-full"
                animate={
                  mobileOpen
                    ? { opacity: 0, x: -20 }
                    : { opacity: 1, x: 0 }
                }
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="block h-[2px] bg-white rounded-full origin-left"
                animate={
                  mobileOpen
                    ? { rotate: -45, y: 0, width: "100%" }
                    : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            {/* Backdrop blur */}
            <motion.div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            {/* Slide-in panel */}
            <motion.div
              className="absolute right-0 top-0 h-full w-72 glass-strong flex flex-col pt-24 px-8"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className="text-lg text-white/70 hover:text-white py-4 border-b border-white/5 transition-colors"
                  onClick={() => setMobileOpen(false)}
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{
                    delay: 0.1 + i * 0.08,
                    type: "spring",
                    stiffness: 120,
                  }}
                  whileHover={{ x: 8 }}
                >
                  <span className="text-cyan mr-2 text-sm font-mono">
                    0{i + 1}.
                  </span>
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                className="mt-8 px-6 py-3 text-center rounded-full bg-gradient-to-r from-cyan to-purple text-white font-medium"
                onClick={() => setMobileOpen(false)}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, type: "spring" }}
                whileTap={{ scale: 0.95 }}
              >
                Let&apos;s Talk
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
