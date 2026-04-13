/* ═══════════════════════════════════════════════════════════════════
   PROJECTS SECTION — 3D Card Grid with Modals
   Features:
   - 3D card grid layout with staggered entrance animations
   - Each card has a small rotating 3D cube/icon
   - Cards flip/lift on scroll entry (rotateX + y transform)
   - Hover: card lifts in 3D, glows, "View Project" button slides in
   - Click: opens a modal with full project details and links
   - Spring-physics throughout for premium feel
   ═══════════════════════════════════════════════════════════════════ */

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { ExternalLink, Github, X } from "lucide-react";

/* ─── Project Data (matches user's actual projects) ───────────── */
interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  gradient: string;
  icon: string;
  link?: string;
  features: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: "College Mini Project",
    description:
      "Technical mini project applying programming and analytical skills. Collaborated with a team.",
    longDescription:
      "A comprehensive college mini project that demonstrates programming proficiency and analytical thinking. Developed in collaboration with a team, this project applies data structures, algorithms, and modern development practices to solve a real-world problem. Emphasis was placed on clean code architecture and effective team collaboration.",
    tags: ["Programming", "Analytics", "Team Project"],
    gradient: "from-cyan-500/20 to-blue-500/20",
    icon: "🎓",
    link: "https://lnkd.in/eRiuHKtu",
    features: [
      "Applied programming & analytical skills",
      "Collaborative team development",
      "Real-world problem solving",
      "Clean code architecture",
    ],
  },
  {
    id: 2,
    title: "Python Calculator Application",
    description:
      "Built a fully functional calculator using Python with arithmetic and logical operations.",
    longDescription:
      "A feature-rich calculator application built entirely in Python, supporting a full range of arithmetic operations (addition, subtraction, multiplication, division) as well as logical operations. The application features robust error handling, input validation, and an intuitive user interface designed for ease of use.",
    tags: ["Python", "OOP", "Logic"],
    gradient: "from-emerald-500/20 to-teal-500/20",
    icon: "🧮",
    features: [
      "Full arithmetic operation support",
      "Logical operations (AND, OR, NOT)",
      "Robust error handling & validation",
      "Clean, intuitive interface",
    ],
  },
  {
    id: 3,
    title: "Data Analysis Using Python",
    description:
      "Performed exploratory data analysis using Pandas and NumPy. Cleaned datasets and extracted meaningful insights.",
    longDescription:
      "An end-to-end data analysis project leveraging the Python data science ecosystem. Used Pandas for data manipulation and cleaning, NumPy for numerical computations, and Matplotlib for visualization. The project involved loading raw datasets, handling missing values, performing statistical analysis, and extracting actionable business insights through visualization.",
    tags: ["Python", "Pandas", "NumPy", "EDA"],
    gradient: "from-violet-500/20 to-purple-500/20",
    icon: "📊",
    features: [
      "Exploratory Data Analysis (EDA)",
      "Data cleaning & preprocessing with Pandas",
      "Statistical analysis with NumPy",
      "Visual insight extraction",
    ],
  },
  {
    id: 4,
    title: "Portfolio Website",
    description:
      "Developing a personal portfolio using HTML, CSS, and JavaScript. (In Progress)",
    longDescription:
      "A modern, responsive personal portfolio website currently under development. Built with HTML5, CSS3, and vanilla JavaScript, the site showcases projects, skills, and experience. Features include smooth scroll animations, responsive design for all devices, and an elegant dark theme with glassmorphism elements.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive"],
    gradient: "from-amber-500/20 to-orange-500/20",
    icon: "🚀",
    features: [
      "Responsive mobile-first design",
      "Smooth scroll animations",
      "Dark theme with glassmorphism",
      "Accessible semantic HTML5",
    ],
  },
];

/* ─── Mini 3D Rotating Cube for Project Cards ─────────────────── 
   A small 3D cube that rotates inside each project card header.
   Uses a wireframe material with emissive glow matching 
   the project's accent color. */
function MiniCube({ color = "#00d4ff" }: { color?: string }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.5;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.7;
  });

  return (
    <Float speed={2} rotationIntensity={0.5}>
      <mesh ref={meshRef}>
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshStandardMaterial
          color={color}
          wireframe
          emissive={color}
          emissiveIntensity={0.4}
          transparent
          opacity={0.6}
        />
      </mesh>
    </Float>
  );
}

/* ─── Project Card Component ──────────────────────────────────── 
   Each card enters the viewport with a 3D flip animation 
   (rotateX + y offset). On hover, it lifts in 3D space 
   and a "View Project" button slides up with spring physics. */
function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: Project;
  index: number;
  onSelect: (p: Project) => void;
}) {
  /* Determine cube color from gradient name */
  const cubeColor = index % 2 === 0 ? "#00d4ff" : "#5e17eb";

  return (
    <motion.div
      layout
      /* 3D flip entrance animation on scroll */
      initial={{ opacity: 0, y: 60, rotateX: 15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        type: "spring",
        stiffness: 80,
        damping: 15,
        delay: index * 0.12,
      }}
      /* 3D lift on hover */
      whileHover={{
        y: -12,
        rotateX: -2,
        rotateY: 3,
        boxShadow: "0 20px 60px rgba(0,212,255,0.15), 0 0 40px rgba(94,23,235,0.08)",
      }}
      className="group relative glass rounded-2xl overflow-hidden cursor-pointer"
      style={{ transformStyle: "preserve-3d", perspective: 800 }}
      onClick={() => onSelect(project)}
      data-cursor="pointer"
    >
      {/* Card Header — Gradient + Mini 3D rotating cube */}
      <div
        className={`relative h-48 bg-gradient-to-br ${project.gradient} overflow-hidden`}
      >
        {/* Icon displayed large */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-6xl opacity-30">{project.icon}</span>
        </div>

        {/* Mini 3D Canvas with rotating cube */}
        <div className="absolute inset-0 flex items-center justify-center opacity-60 group-hover:opacity-100 transition-opacity duration-500">
          <Canvas
            camera={{ position: [0, 0, 2.5], fov: 40 }}
            dpr={[1, 1.5]}
            style={{ width: "100%", height: "100%" }}
          >
            <ambientLight intensity={0.4} />
            <pointLight position={[2, 2, 2]} intensity={0.6} color={cubeColor} />
            <MiniCube color={cubeColor} />
          </Canvas>
        </div>

        {/* Hover overlay with "View Project" button — slides up with spring */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent flex items-end justify-center pb-6"
          initial={{ y: "100%" }}
          whileHover={{ y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <motion.span
            className="px-5 py-2 rounded-full bg-gradient-to-r from-cyan to-purple text-white text-sm font-medium"
            initial={{ scale: 0.8, opacity: 0 }}
            whileHover={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            View Project →
          </motion.span>
        </motion.div>
      </div>

      {/* Card Body — Title, description, tags */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-white/90 mb-2 group-hover:text-white transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-white/40 leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-white/5 text-white/40"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-white/5 text-white/30">
              +{project.tags.length - 3}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Project Modal ───────────────────────────────────────────── 
   Full detail view of a project — opens with scale/y spring 
   animation and closes with reverse. Contains full description,
   features list, tags, and action buttons. */
function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Modal Panel */}
      <motion.div
        className="relative glass-strong rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto z-10"
        initial={{ scale: 0.85, y: 40, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.85, y: 40, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {/* Header gradient + icon */}
        <div
          className={`relative h-52 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}
        >
          <span className="text-7xl">{project.icon}</span>
          <motion.button
            className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center text-white/60 hover:text-white transition-colors"
            onClick={onClose}
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
          >
            <X size={18} />
          </motion.button>
        </div>

        <div className="p-8">
          <h3 className="text-2xl md:text-3xl font-bold mb-3">
            {project.title}
          </h3>
          <p className="text-white/50 leading-relaxed mb-6 text-sm md:text-base">
            {project.longDescription}
          </p>

          {/* Features list */}
          <h4 className="text-sm font-mono text-cyan mb-3 tracking-wider uppercase">
            Key Features
          </h4>
          <ul className="space-y-2 mb-8">
            {project.features.map((f, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1, type: "spring" }}
                className="flex items-start gap-3 text-sm text-white/60"
              >
                <span className="text-purple mt-0.5">▹</span>
                {f}
              </motion.li>
            ))}
          </ul>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-full text-xs font-mono bg-white/5 text-cyan/70 border border-cyan/10"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            {project.link && (
              <motion.a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan to-purple text-center text-sm text-white font-medium flex items-center justify-center gap-2"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <ExternalLink size={16} />
                View Project
              </motion.a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Projects Section ────────────────────────────────────────── */
export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-28 md:py-36 px-6">
      {/* Background glow */}
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,212,255,0.04) 0%, transparent 70%)",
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
          <span className="text-sm font-mono text-cyan tracking-widest uppercase">
            Featured Work
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-lg mx-auto text-sm">
            A selection of projects I&apos;ve built to solve real problems and
            explore new technologies.
          </p>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
