/* ═══════════════════════════════════════════════════════════════════
   SKILLS SECTION — 3D Interactive Orbiting Skill Spheres
   Features:
   - 3D orbiting skill spheres using React Three Fiber
   - Category filter with animated transitions
   - Progress bars with staggered reveal
   - Skill cards with 3D hover effects (rotate/glow)
   - Particle burst on viewport entry
   ═══════════════════════════════════════════════════════════════════ */

"use client";

import { motion } from "framer-motion";
import { useState, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";

/* ─── Skill Data ──────────────────────────────────────────────── */
interface Skill {
  name: string;
  level: number;
  icon: string;
  category: string;
  color: string;
}

const skills: Skill[] = [
  { name: "Python", level: 88, icon: "🐍", category: "Languages", color: "#00d4ff" },
  { name: "Java", level: 75, icon: "☕", category: "Languages", color: "#ed8b00" },
  { name: "HTML", level: 90, icon: "🌐", category: "Languages", color: "#e34f26" },
  { name: "CSS", level: 85, icon: "🎨", category: "Languages", color: "#264de4" },
  { name: "JavaScript", level: 82, icon: "⚡", category: "Languages", color: "#f0db4f" },
  { name: "MySQL", level: 80, icon: "🐬", category: "Data & Tools", color: "#00758F" },
  { name: "Microsoft Excel", level: 78, icon: "📊", category: "Data & Tools", color: "#217346" },
  { name: "Power BI", level: 72, icon: "📈", category: "Data & Tools", color: "#F2C811" },
  { name: "Git", level: 80, icon: "🔀", category: "Data & Tools", color: "#f34f29" },
  { name: "GitHub", level: 82, icon: "🐙", category: "Data & Tools", color: "#fff" },
  { name: "Data Analysis", level: 80, icon: "🔍", category: "Concepts", color: "#00d4ff" },
  { name: "Basic ML", level: 70, icon: "🤖", category: "Concepts", color: "#5e17eb" },
  { name: "Problem Solving", level: 85, icon: "🧩", category: "Concepts", color: "#00d4ff" },
];

const categories = ["All", "Languages", "Data & Tools", "Concepts"];

/* ─── 3D Orbiting Skill Sphere ────────────────────────────────── 
   A single sphere in the 3D skill orbit. Each sphere orbits 
   at a unique radius, speed, and angle. The sphere has a 
   glowing material that emits the skill's accent color. */
function OrbitingSphere({
  radius,
  speed,
  offset,
  color,
  size = 0.12,
}: {
  radius: number;
  speed: number;
  offset: number;
  color: string;
  size?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime * speed + offset;
    meshRef.current.position.x = Math.cos(t) * radius;
    meshRef.current.position.y = Math.sin(t * 0.7) * radius * 0.5;
    meshRef.current.position.z = Math.sin(t) * radius;
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[size, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}

/* ─── 3D Central Core Sphere ──────────────────────────────────── 
   The central glowing sphere at the center of the skill orbit.
   Slowly pulses and rotates. */
function CoreSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    const scale = 1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.05;
    meshRef.current.scale.setScalar(scale);
  });

  return (
    <Float speed={1} rotationIntensity={0.2}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[0.4, 3]} />
        <meshStandardMaterial
          color="#0a0a0a"
          emissive="#00d4ff"
          emissiveIntensity={0.2}
          wireframe
          transparent
          opacity={0.5}
        />
      </mesh>
    </Float>
  );
}

/* ─── 3D Skill Cloud Scene ────────────────────────────────────── 
   Assembles the central core + orbiting spheres + lights 
   into a complete 3D skill visualization. */
function SkillCloudScene() {
  /* Generate unique orbit parameters for each skill */
  const orbitData = useMemo(
    () =>
      skills.map((skill, i) => ({
        radius: 1.2 + (i % 3) * 0.6,
        speed: 0.3 + Math.random() * 0.4,
        offset: (i / skills.length) * Math.PI * 2,
        color: skill.color,
        size: 0.08 + Math.random() * 0.08,
      })),
    []
  );

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[3, 3, 3]} intensity={0.5} color="#00d4ff" />
      <pointLight position={[-3, -2, 2]} intensity={0.3} color="#5e17eb" />

      <CoreSphere />

      {orbitData.map((orbit, i) => (
        <OrbitingSphere key={i} {...orbit} />
      ))}

      {/* Orbit ring guides (visual scaffolding) */}
      {[1.2, 1.8, 2.4].map((r, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[r - 0.005, r + 0.005, 64]} />
          <meshBasicMaterial
            color="#00d4ff"
            transparent
            opacity={0.05}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </>
  );
}

/* ─── Skills Section ──────────────────────────────────────────── */
export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="relative py-28 md:py-36 px-6">
      {/* Background Glow */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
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
          <span className="text-sm font-mono text-purple tracking-widest uppercase">
            What I work with
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3">
            My <span className="gradient-text">Skills</span>
          </h2>
        </motion.div>

        {/* 3D Skill Cloud — Orbiting spheres visualization */}
        <motion.div
          className="h-[300px] md:h-[350px] mb-12 rounded-3xl overflow-hidden glass"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 60, damping: 15 }}
        >
          <Canvas
            camera={{ position: [0, 0, 4.5], fov: 50 }}
            dpr={[1, 1.5]}
          >
            <SkillCloudScene />
          </Canvas>
        </motion.div>

        {/* Category Filter Buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-cyan to-purple text-white shadow-[0_0_20px_rgba(0,212,255,0.3)]"
                  : "glass text-white/50 hover:text-white"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Skill Cards Grid */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
          layout
        >
          {filtered.map((skill, i) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                type: "spring",
                stiffness: 80,
                damping: 15,
                delay: i * 0.05,
              }}
              whileHover={{
                scale: 1.08,
                y: -8,
                rotateY: 8,
                boxShadow: `0 0 25px ${skill.color}33, 0 0 50px ${skill.color}15`,
              }}
              className="glass rounded-2xl p-5 flex flex-col items-center gap-3 group cursor-pointer"
              style={{ transformStyle: "preserve-3d", perspective: 600 }}
            >
              {/* Skill Icon with hover rotation */}
              <motion.span
                className="text-3xl"
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.2 }}
                transition={{ duration: 0.4 }}
              >
                {skill.icon}
              </motion.span>

              {/* Skill Name */}
              <span className="text-xs md:text-sm font-medium text-white/80 text-center">
                {skill.name}
              </span>

              {/* Progress Bar */}
              <div className="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: skill.color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 1.2,
                    delay: 0.3 + i * 0.05,
                    ease: "easeOut",
                  }}
                />
              </div>

              {/* Percentage Label */}
              <motion.span
                className="text-[10px] font-mono text-white/30 group-hover:text-white/60 transition-colors"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.05 }}
              >
                {skill.level}%
              </motion.span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
