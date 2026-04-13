/* ═══════════════════════════════════════════════════════════════════
   EDUCATION & CERTIFICATIONS — Vertical 3D Timeline
   Features:
   - Glowing vertical timeline with scroll-linked height animation
   - Floating milestone orbs that expand on viewport entry
   - Education details + certification cards
   - Alternating left/right layout on desktop, linear on mobile
   - Each item enters with spring physics & stagger
   ═══════════════════════════════════════════════════════════════════ */

"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  GraduationCap,
  Award,
  BookOpen,
  Brain,
  BarChart3,
  Briefcase,
} from "lucide-react";

/* ─── Timeline Data ───────────────────────────────────────────── */
interface TimelineItem {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ReactNode;
  type: "education" | "certification";
}

const timelineData: TimelineItem[] = [
  {
    year: "2024 – 2027",
    title: "B.Tech CSE (Data Science)",
    subtitle: "Bhubaneswar Engineering College — BPUT, Odisha",
    description:
      "Pursuing Bachelor of Technology in Computer Science Engineering with specialization in Data Science. Expected graduation in 2027. Focused on Machine Learning, Data Analytics, and modern web development.",
    icon: <GraduationCap size={20} />,
    type: "education",
  },
  {
    year: "2024",
    title: "Adobe Graphic Designer Certification",
    subtitle: "Coursera",
    description:
      "Completed comprehensive graphic design certification covering Adobe tools, design principles, and visual communication strategies.",
    icon: <Award size={20} />,
    type: "certification",
  },
  {
    year: "2024",
    title: "SQL Using AI Workshop",
    subtitle: "AI for Techies",
    description:
      "Hands-on workshop covering advanced SQL querying techniques enhanced by AI tools. Learned to write optimized queries and leverage AI-assisted database management.",
    icon: <BookOpen size={20} />,
    type: "certification",
  },
  {
    year: "2024",
    title: "Artificial Intelligence Internship",
    subtitle: "NIELIT (National Institute of Electronics & IT)",
    description:
      "Completed a structured AI internship program at NIELIT, gaining hands-on experience with neural networks, data preprocessing, and model training methodologies.",
    icon: <Brain size={20} />,
    type: "certification",
  },
  {
    year: "2024",
    title: "Artificial Intelligence for All",
    subtitle: "Infosys Springboard",
    description:
      "Comprehensive AI fundamentals course covering machine learning concepts, deep learning basics, NLP, and computer vision through Infosys Springboard platform.",
    icon: <Brain size={20} />,
    type: "certification",
  },
  {
    year: "2024",
    title: "30-Day MasterClass in Data Analytics",
    subtitle: "Online Certification",
    description:
      "Intensive 30-day program covering end-to-end data analytics pipeline: data collection, cleaning, EDA, visualization, and reporting using Python and Power BI.",
    icon: <BarChart3 size={20} />,
    type: "certification",
  },
  {
    year: "2024",
    title: "Internship in Data Analytics",
    subtitle: "Professional Experience",
    description:
      "Hands-on internship applying data analytics skills to real-world business datasets. Involved data cleaning, statistical analysis, and creating actionable reports and dashboards.",
    icon: <Briefcase size={20} />,
    type: "certification",
  },
];

/* ─── Timeline Card Component ─────────────────────────────────── 
   Single timeline item — alternates left/right on desktop.
   Enters viewport with spring animation from the appropriate
   side. The center dot pulses on entry. */
function TimelineCard({
  item,
  index,
}: {
  item: TimelineItem;
  index: number;
}) {
  const isLeft = index % 2 === 0;

  /* Type-based gradient colors */
  const typeColors = {
    education: "from-cyan to-blue-400",
    certification: "from-purple to-pink-400",
  };

  const typeBgColors = {
    education: "bg-cyan/10 text-cyan border-cyan/20",
    certification: "bg-purple/10 text-purple border-purple/20",
  };

  return (
    <div
      className={`relative flex items-center w-full mb-12 md:mb-16 ${
        isLeft ? "md:flex-row" : "md:flex-row-reverse"
      } flex-row`}
    >
      {/* Content Card */}
      <motion.div
        className={`w-full md:w-[calc(50%-2rem)] ${
          isLeft ? "md:pr-0" : "md:pl-0"
        } pl-12 md:pl-0`}
        initial={{
          opacity: 0,
          x: isLeft ? -50 : 50,
          y: 20,
        }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{
          type: "spring",
          stiffness: 80,
          damping: 15,
          delay: 0.1,
        }}
      >
        <motion.div
          className="glass rounded-2xl p-6 hover:glow-cyan transition-shadow duration-500 group"
          whileHover={{ y: -5 }}
        >
          {/* Year Badge */}
          <span
            className={`inline-block px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-gradient-to-r ${typeColors[item.type]} text-white mb-3`}
          >
            {item.year}
          </span>

          <div className="flex items-start gap-3 mb-3">
            {/* Icon with colored background */}
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center border ${typeBgColors[item.type]} shrink-0`}
            >
              {item.icon}
            </div>
            <div>
              <h3 className="text-base md:text-lg font-semibold text-white/90 group-hover:text-white transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-cyan/60 font-mono">{item.subtitle}</p>
            </div>
          </div>

          <p className="text-sm text-white/40 leading-relaxed">
            {item.description}
          </p>

          {/* Type label */}
          <div className="mt-3">
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/20">
              {item.type === "education" ? "📚 Education" : "🏆 Certification"}
            </span>
          </div>
        </motion.div>
      </motion.div>

      {/* Center Milestone Orb (Desktop) — Expands on viewport entry */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-10">
        <motion.div
          className={`w-5 h-5 rounded-full bg-gradient-to-r ${typeColors[item.type]} border-4 border-[#0a0a0a]`}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
            delay: 0.2,
          }}
          /* Glow effect on the orb */
          style={{
            boxShadow:
              item.type === "education"
                ? "0 0 15px rgba(0,212,255,0.4)"
                : "0 0 15px rgba(94,23,235,0.4)",
          }}
        />
      </div>

      {/* Mobile Milestone Orb */}
      <div className="md:hidden absolute left-[20px] -translate-x-1/2 z-10">
        <motion.div
          className={`w-3.5 h-3.5 rounded-full bg-gradient-to-r ${typeColors[item.type]} border-3 border-[#0a0a0a]`}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
            delay: 0.2,
          }}
        />
      </div>

      {/* Empty spacer for opposite side (desktop) */}
      <div className="hidden md:block w-[calc(50%-2rem)]" />
    </div>
  );
}

/* ─── Education & Certifications Section ──────────────────────── */
export default function Education() {
  const containerRef = useRef<HTMLDivElement>(null);

  /* Scroll-linked vertical line height animation */
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="education" className="relative py-28 md:py-36 px-6">
      {/* Background glow */}
      <div
        className="absolute top-1/3 left-0 w-[500px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(94,23,235,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Title */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 80, damping: 15 }}
        >
          <span className="text-sm font-mono text-purple tracking-widest uppercase">
            My Journey
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3">
            Education &{" "}
            <span className="gradient-text">Certifications</span>
          </h2>
        </motion.div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative">
          {/* Vertical Line — Desktop (glowing, scroll-linked) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-white/5">
            <motion.div
              className="w-full bg-gradient-to-b from-cyan to-purple"
              style={{ height: lineHeight }}
            />
          </div>

          {/* Vertical Line — Mobile */}
          <div className="md:hidden absolute left-[20px] top-0 bottom-0 w-[2px] -translate-x-1/2 bg-white/5">
            <motion.div
              className="w-full bg-gradient-to-b from-cyan to-purple"
              style={{ height: lineHeight }}
            />
          </div>

          {/* Timeline Items */}
          {timelineData.map((item, i) => (
            <TimelineCard key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
