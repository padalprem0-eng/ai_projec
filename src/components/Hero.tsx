/* ═══════════════════════════════════════════════════════════════════
   HERO SECTION — Full-screen immersive 3D experience
   Features:
   - React Three Fiber canvas with floating data cubes & particles
   - Neural network connection lines between nodes
   - Parallax name text that tilts on mouse move
   - Scroll-linked opacity & Y transforms
   - Floating geometric CSS shapes in background
   ═══════════════════════════════════════════════════════════════════ */

"use client";

import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

/* ─── 3D Floating Data Cube ───────────────────────────────────── 
   Glowing wireframe cubes that float and rotate in the scene, 
   representing data/code. Each cube has a unique rotation speed
   and position to create visual depth. */
function DataCube({
  position,
  size = 0.4,
  color = "#00d4ff",
  speed = 1,
}: {
  position: [number, number, number];
  size?: number;
  color?: string;
  speed?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x =
      Math.sin(state.clock.elapsedTime * speed * 0.5) * 0.5;
    meshRef.current.rotation.y = state.clock.elapsedTime * speed * 0.3;
    meshRef.current.rotation.z =
      Math.cos(state.clock.elapsedTime * speed * 0.4) * 0.3;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh ref={meshRef} position={position}>
        <boxGeometry args={[size, size, size]} />
        <meshStandardMaterial
          color={color}
          wireframe
          transparent
          opacity={0.4}
          emissive={color}
          emissiveIntensity={0.3}
        />
      </mesh>
    </Float>
  );
}

/* ─── 3D Neural Network Particles ─────────────────────────────── 
   A particle system that simulates a neural network with 
   floating nodes and connection lines. Nodes gently oscillate 
   while lines connect nearby particles. */
function NeuralParticles({ count = 50 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  /* Generate initial particle positions (memoized to avoid re-creation) */
  const particleData = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const speeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;

      /* Alternate between cyan and purple tints */
      const isCyan = Math.random() > 0.5;
      colors[i * 3] = isCyan ? 0 : 0.37;
      colors[i * 3 + 1] = isCyan ? 0.83 : 0.09;
      colors[i * 3 + 2] = isCyan ? 1 : 0.92;

      speeds[i] = Math.random() * 0.5 + 0.2;
    }

    return { positions, colors, speeds };
  }, [count]);

  /* Animate particles every frame — gentle oscillation */
  useFrame((state) => {
    if (!pointsRef.current) return;
    const positions = pointsRef.current.geometry.attributes.position
      .array as Float32Array;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const speed = particleData.speeds[i];
      positions[idx + 1] +=
        Math.sin(state.clock.elapsedTime * speed + i) * 0.002;
      positions[idx] +=
        Math.cos(state.clock.elapsedTime * speed * 0.5 + i) * 0.001;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;

    /* Build connection lines between nearby particles */
    if (linesRef.current) {
      const linePositions: number[] = [];
      for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          const dx = positions[i * 3] - positions[j * 3];
          const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
          const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < 2.5) {
            linePositions.push(
              positions[i * 3],
              positions[i * 3 + 1],
              positions[i * 3 + 2],
              positions[j * 3],
              positions[j * 3 + 1],
              positions[j * 3 + 2]
            );
          }
        }
      }

      const lineGeometry = new THREE.BufferGeometry();
      lineGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(linePositions, 3)
      );
      linesRef.current.geometry.dispose();
      linesRef.current.geometry = lineGeometry;
    }
  });

  return (
    <>
      {/* Particle points */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={count}
            array={particleData.positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={count}
            array={particleData.colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          vertexColors
          transparent
          opacity={0.7}
          sizeAttenuation
        />
      </points>

      {/* Connection lines between close particles */}
      <lineSegments ref={linesRef}>
        <bufferGeometry />
        <lineBasicMaterial color="#00d4ff" transparent opacity={0.08} />
      </lineSegments>
    </>
  );
}

/* ─── 3D Floating Sphere (Hero decoration) ────────────────────── 
   A distorted sphere that acts as the central hero 3D element.
   Uses MeshDistortMaterial for organic warping. */
function HeroSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.1;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.15;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={1}>
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <icosahedronGeometry args={[1.8, 4]} />
        <MeshDistortMaterial
          color="#0a0a0a"
          emissive="#00d4ff"
          emissiveIntensity={0.15}
          wireframe
          transparent
          opacity={0.35}
          distort={0.3}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

/* ─── 3D Scene Composition ────────────────────────────────────── 
   Assembles all 3D elements into a complete hero scene with
   proper lighting and camera setup. */
function HeroScene() {
  return (
    <>
      {/* Ambient light for base visibility */}
      <ambientLight intensity={0.2} />
      {/* Point lights for glow effects */}
      <pointLight position={[5, 5, 5]} intensity={0.5} color="#00d4ff" />
      <pointLight position={[-5, -3, 3]} intensity={0.3} color="#5e17eb" />

      {/* Central distorted sphere */}
      <HeroSphere />

      {/* Neural network particle system */}
      <NeuralParticles count={40} />

      {/* Floating data cubes scattered around the scene */}
      <DataCube position={[-3, 2, -2]} color="#00d4ff" speed={0.8} size={0.5} />
      <DataCube position={[3.5, -1, -1]} color="#5e17eb" speed={1.2} size={0.35} />
      <DataCube position={[-2, -2.5, 1]} color="#00d4ff" speed={0.6} size={0.45} />
      <DataCube position={[2, 2.5, -3]} color="#5e17eb" speed={1} size={0.3} />
      <DataCube position={[0, -3, 2]} color="#00d4ff" speed={0.9} size={0.4} />
      <DataCube position={[-4, 0.5, -1]} color="#5e17eb" speed={0.7} size={0.5} />
    </>
  );
}

/* ─── Floating CSS Geometric Shapes (background layer) ────────── 
   Pure CSS shapes that float behind the 3D canvas for 
   additional visual depth and parallax effect. */
interface ShapeProps {
  size: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
  type: "circle" | "square" | "hexagon";
  color: string;
}

function FloatingShape({
  size,
  x,
  y,
  delay,
  duration,
  type,
  color,
}: ShapeProps) {
  const shapeStyle: React.CSSProperties = {
    position: "absolute",
    left: `${x}%`,
    top: `${y}%`,
    width: size,
    height: size,
    opacity: 0.06,
  };

  const getShape = () => {
    switch (type) {
      case "circle":
        return (
          <div
            style={{ ...shapeStyle, borderRadius: "50%", border: `1px solid ${color}` }}
          />
        );
      case "square":
        return (
          <div
            style={{
              ...shapeStyle,
              border: `1px solid ${color}`,
              transform: "rotate(45deg)",
            }}
          />
        );
      case "hexagon":
        return (
          <svg
            style={{ ...shapeStyle, opacity: 0.05 }}
            viewBox="0 0 100 100"
            fill="none"
            stroke={color}
            strokeWidth="1"
          >
            <polygon points="50,2 95,25 95,75 50,98 5,75 5,25" />
          </svg>
        );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{
        opacity: 1,
        y: [0, -15, 8, -10, 0],
        x: [0, 8, -5, 10, 0],
        rotate: [0, 5, -3, 8, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {getShape()}
    </motion.div>
  );
}

/* ─── Hero Section ────────────────────────────────────────────── */
export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  /* Scroll-linked transforms for parallax */
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  /* Track mouse for subtle name parallax on desktop */
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMousePos({
      x: (e.clientX - rect.width / 2) / rect.width,
      y: (e.clientY - rect.height / 2) / rect.height,
    });
  }, []);

  /* Background floating geometric shapes */
  const shapes: ShapeProps[] = [
    { size: 80, x: 10, y: 20, delay: 0, duration: 12, type: "hexagon", color: "#00d4ff" },
    { size: 50, x: 80, y: 15, delay: 1, duration: 14, type: "circle", color: "#5e17eb" },
    { size: 40, x: 70, y: 70, delay: 0.5, duration: 10, type: "square", color: "#00d4ff" },
    { size: 60, x: 15, y: 75, delay: 2, duration: 16, type: "circle", color: "#5e17eb" },
    { size: 30, x: 50, y: 30, delay: 1.5, duration: 11, type: "circle", color: "#00d4ff" },
    { size: 45, x: 90, y: 50, delay: 0.8, duration: 13, type: "hexagon", color: "#5e17eb" },
  ];

  return (
    <motion.section
      ref={containerRef}
      id="hero"
      className="relative h-screen flex items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
      style={{ opacity }}
    >
      {/* Animated Radial Gradient Background */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(0,212,255,0.1) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 60%, rgba(94,23,235,0.07) 0%, transparent 50%)",
          }}
        />
      </motion.div>

      {/* CSS Floating Shapes — subtle depth layer */}
      <motion.div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{ x: mousePos.x * -20, y: mousePos.y * -20 }}
      >
        {shapes.map((shape, i) => (
          <FloatingShape key={i} {...shape} />
        ))}
      </motion.div>

      {/* ═══ 3D CANVAS ═══ Full-screen Three.js scene */}
      <div className="absolute inset-0 z-[2]">
        <Canvas
          camera={{ position: [0, 0, 6], fov: 60 }}
          dpr={[1, 1.5]}
          style={{ pointerEvents: "none" }}
        >
          <HeroScene />
        </Canvas>
      </div>

      {/* ═══ HERO TEXT CONTENT ═══ */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        style={{
          y: textY,
          /* Subtle mouse-follow parallax on the text */
          rotateX: mousePos.y * -3,
          rotateY: mousePos.x * 3,
        }}
      >
        {/* Pre-title */}
        <motion.p
          className="text-sm md:text-base font-mono text-cyan/80 mb-4 tracking-widest uppercase"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.3 }}
        >
          Hello, I&apos;m
        </motion.p>

        {/* Name — Large display text */}
        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-none mb-6"
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.5 }}
        >
          <span className="block text-white">Prem</span>
          <span className="block gradient-text mt-2">Padal</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          className="text-base md:text-lg text-white/50 max-w-2xl mx-auto leading-relaxed mb-10"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.7 }}
        >
          3rd Year B.Tech CSE (Data Science) Student —{" "}
          <span className="text-cyan">AI</span>,{" "}
          <span className="text-purple">Data</span> &{" "}
          <span className="text-white/70">Problem Solving</span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.9 }}
        >
          <motion.a
            href="#projects"
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-cyan to-purple text-white font-medium text-sm tracking-wide hover:shadow-[0_0_30px_rgba(0,212,255,0.4)] transition-shadow duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            View My Work
          </motion.a>
          <motion.a
            href="#contact"
            className="px-8 py-3.5 rounded-full border border-white/10 text-white/70 font-medium text-sm tracking-wide hover:border-cyan/40 hover:text-white transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Get In Touch
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.span className="text-xs text-white/30 font-mono tracking-widest">
          SCROLL
        </motion.span>
        <motion.div
          className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.div
            className="w-1 h-2 rounded-full bg-cyan"
            animate={{ opacity: [0.3, 1, 0.3], scaleY: [1, 1.5, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.div>

      {/* Bottom Gradient Fade to #0a0a0a */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0a0a0a] to-transparent z-[5]" />
    </motion.section>
  );
}
