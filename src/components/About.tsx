/* ═══════════════════════════════════════════════════════════════════
   ABOUT SECTION — Bio, photo with 3D tilt, animated stats
   Features:
   - Profile photo with 3D hover tilt & glow ring
   - Bio text fades in with spring animation
   - Count-up stats animation
   - Staggered reveal of bio items
   ═══════════════════════════════════════════════════════════════════ */

"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { MapPin, Mail, Phone, Linkedin } from "lucide-react";
import { useRef, useCallback } from "react";

/* ─── Animation Variants ──────────────────────────────────────── */
const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80, damping: 15 },
  },
};

/* ─── Stats Data ──────────────────────────────────────────────── */
const stats = [
  { label: "Projects", value: 4, suffix: "+" },
  { label: "Skills", value: 14, suffix: "+" },
  { label: "Certifications", value: 6, suffix: "" },
  { label: "Year of Study", value: 3, suffix: "rd" },
];

/* ─── Bio Highlights ──────────────────────────────────────────── */
const bioItems = [
  "🎓 3rd Year BTech CSE (Data Science) — BPUT, Odisha",
  "💻 Passionate about AI, Data Analysis & Machine Learning",
  "📊 Focused on turning data into actionable insights",
  "🚀 Seeking internships to apply real-world skills",
  "🌱 Continuously learning new tools & frameworks",
];

/* ─── Count-Up Animation Component ────────────────────────────── 
   Animates a number from 0 to the target value using 
   Framer Motion's whileInView and onUpdate callback. */
function CountUp({ target, suffix }: { target: number; suffix: string }) {
  return (
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <motion.span
        initial={0}
        whileInView={target}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: "easeOut" }}
        onUpdate={(latest) => {
          const el = document.getElementById(`stat-${target}-${suffix}`);
          if (el) el.textContent = `${Math.round(latest as number)}${suffix}`;
        }}
      />
      <span
        id={`stat-${target}-${suffix}`}
        className="text-3xl md:text-4xl font-bold gradient-text"
      >
        0{suffix}
      </span>
    </motion.span>
  );
}

/* ─── 3D Tilt Photo Component ─────────────────────────────────── 
   Creates a perspective-aware tilt effect on the profile photo 
   when the user hovers. Uses Framer Motion's useMotionValue 
   and useTransform to map mouse position to rotation angles.
   
   Fixed: Separated useTransform and useSpring to avoid hook 
   nesting issues. Applied perspective on a wrapper div. */
function TiltPhoto() {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  /* Transform mouse position to rotation angles */
  const rawRotateX = useTransform(mouseY, [-0.5, 0.5], [12, -12]);
  const rawRotateY = useTransform(mouseX, [-0.5, 0.5], [-12, 12]);

  /* Apply spring physics for smooth, organic tilt */
  const rotateX = useSpring(rawRotateX, { stiffness: 200, damping: 20 });
  const rotateY = useSpring(rawRotateY, { stiffness: 200, damping: 20 });

  const handleMouse = useCallback(
    (e: React.MouseEvent) => {
      const rect = cardRef.current?.getBoundingClientRect();
      if (!rect) return;
      mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
      mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="relative group cursor-pointer"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ type: "spring", stiffness: 80, damping: 15 }}
    >
      {/* Perspective wrapper — perspective on parent, transforms on child */}
      <div style={{ perspective: 600 }}>
        <motion.div
          ref={cardRef}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          onMouseMove={handleMouse}
          onMouseLeave={handleMouseLeave}
        >
          {/* Animated glow ring that rotates on hover */}
          <motion.div
            className="absolute -inset-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background:
                "conic-gradient(from 0deg, #00d4ff, #5e17eb, #00d4ff)",
              filter: "blur(15px)",
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />

          {/* Photo container */}
          <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-[#00d4ff]/30 transition-colors duration-500">
            {/* Placeholder gradient with initials */}
            <div className="w-full h-full bg-gradient-to-br from-[#00d4ff]/20 via-[#5e17eb]/20 to-[#00d4ff]/10 flex items-center justify-center">
              <span className="text-6xl md:text-7xl font-bold gradient-text">
                PP
              </span>
            </div>
          </div>

          {/* "Open to Work" status badge */}
          <motion.div
            className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full glass text-xs font-mono flex items-center gap-1.5"
            style={{ color: "#00d4ff" }}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, type: "spring" }}
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Open to Work
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ─── About Section ───────────────────────────────────────────── */
export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36 px-6">
      {/* Background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(94,23,235,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 80, damping: 15 }}
        >
          <span
            className="text-sm font-mono tracking-widest uppercase"
            style={{ color: "#00d4ff" }}
          >
            Get to know me
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* 3D Tilt Profile Photo */}
          <div className="flex justify-center">
            <TiltPhoto />
          </div>

          {/* Bio Content — Staggered spring animations */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h3
              variants={fadeInUp}
              className="text-xl md:text-2xl font-semibold mb-4 text-white/90"
            >
              I&apos;m{" "}
              <span className="gradient-text">Prem Padal</span>, a Data
              Science enthusiast from Bhubaneswar, Odisha.
            </motion.h3>

            <motion.p
              variants={fadeInUp}
              className="text-white/50 leading-relaxed mb-6 text-sm md:text-base"
            >
              Enthusiastic B.Tech Computer Science Engineering (Data Science)
              student in my 3rd year, seeking an internship to apply
              programming, data analysis, and machine learning skills in
              real-world projects. Passionate about solving problems using
              technology and continuously learning new tools and frameworks.
            </motion.p>

            {/* Bio highlight items */}
            <div className="space-y-3 mb-8">
              {bioItems.map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="flex items-start gap-3 text-sm text-white/60"
                >
                  <span className="mt-0.5 text-base">{item.split(" ")[0]}</span>
                  <span>{item.split(" ").slice(1).join(" ")}</span>
                </motion.div>
              ))}
            </div>

            {/* Contact quick info */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap gap-4 mb-6"
            >
              <span className="flex items-center gap-1.5 text-xs text-white/40">
                <MapPin size={14} style={{ color: "#00d4ff" }} /> Bhubaneswar, Odisha
              </span>
              <span className="flex items-center gap-1.5 text-xs text-white/40">
                <Phone size={14} style={{ color: "#00d4ff" }} /> +91 7735225088
              </span>
              <span className="flex items-center gap-1.5 text-xs text-white/40">
                <Mail size={14} style={{ color: "#00d4ff" }} /> padalprem0@gmail.com
              </span>
              <a
                href="https://linkedin.com/in/prem-padal-781121354"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-white/40 hover:text-[#00d4ff] transition-colors"
              >
                <Linkedin size={14} style={{ color: "#00d4ff" }} /> LinkedIn
              </a>
            </motion.div>

            {/* CTA Button */}
            <motion.a
              variants={fadeInUp}
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#00d4ff]/30 text-sm hover:bg-[#00d4ff]/10 transition-all duration-300"
              style={{ color: "#00d4ff" }}
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.97 }}
            >
              Let&apos;s Connect
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </motion.a>
          </motion.div>
        </div>

        {/* Stats Grid — Count-up animations */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.3 }}
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              className="glass rounded-2xl p-6 text-center hover:glow-cyan transition-shadow duration-500"
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <CountUp target={stat.value} suffix={stat.suffix} />
              <p className="text-xs md:text-sm text-white/40 mt-2 font-mono">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
