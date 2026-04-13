/* ═══════════════════════════════════════════════════════════════════
   CONTACT SECTION — 3D Form with Particle Explosion on Success
   Features:
   - 3D-styled form with floating input fields
   - Labels animate color on focus
   - Submit triggers particle explosion animation
   - Social links with hover glow
   - Actual contact details (phone, email, LinkedIn)
   ═══════════════════════════════════════════════════════════════════ */

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, FormEvent, useCallback } from "react";
import {
  MapPin,
  Mail,
  Phone,
  Linkedin,
  Github,
  Send,
  Sparkles,
} from "lucide-react";

/* ─── Social Links Data ───────────────────────────────────────── */
const socials = [
  {
    name: "LinkedIn",
    icon: <Linkedin size={20} />,
    href: "https://linkedin.com/in/prem-padal-781121354",
    color: "#0077B5",
  },
  {
    name: "GitHub",
    icon: <Github size={20} />,
    href: "https://github.com/prempadal",
    color: "#fff",
  },
  {
    name: "Email",
    icon: <Mail size={20} />,
    href: "mailto:padalprem0@gmail.com",
    color: "#00d4ff",
  },
  {
    name: "Phone",
    icon: <Phone size={20} />,
    href: "tel:+917735225088",
    color: "#5e17eb",
  },
];

/* ─── Particle Explosion Component ────────────────────────────── 
   Creates a burst of particles from the center of the submit 
   button on successful form submission. Each particle shoots 
   outward with random direction, size, and color. Uses 
   framer-motion for the bursty animation. */
function ParticleExplosion() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: (Math.random() - 0.5) * 300,
    y: (Math.random() - 0.5) * 300,
    size: Math.random() * 8 + 3,
    color: Math.random() > 0.5 ? "#00d4ff" : "#5e17eb",
    delay: Math.random() * 0.2,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-20">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 10px ${p.color}`,
          }}
          initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
          animate={{ x: p.x, y: p.y, scale: 0, opacity: 0 }}
          transition={{
            duration: 0.8,
            delay: p.delay,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

/* ─── Contact Section ─────────────────────────────────────────── */
export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showParticles, setShowParticles] = useState(false);

  /* Form submission handler — simulates API call */
  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault();
      setIsSubmitting(true);

      /* Simulate network request */
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setIsSubmitting(false);
      setSubmitted(true);
      setShowParticles(true);
      setFormState({ name: "", email: "", message: "" });

      /* Hide success state after 4 seconds */
      setTimeout(() => {
        setSubmitted(false);
        setShowParticles(false);
      }, 4000);
    },
    []
  );

  /* Dynamic input classes — glow on focus */
  const inputClasses = (field: string) =>
    `w-full bg-white/[0.03] border rounded-xl px-5 py-3.5 text-sm text-white/80 placeholder-white/20 transition-all duration-300 focus:outline-none ${
      focusedField === field
        ? "border-cyan/50 shadow-[0_0_20px_rgba(0,212,255,0.15)]"
        : "border-white/[0.06] hover:border-white/10"
    }`;

  return (
    <section id="contact" className="relative py-28 md:py-36 px-6">
      {/* Background glows */}
      <div
        className="absolute bottom-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,212,255,0.05) 0%, transparent 60%)",
        }}
      />
      <div
        className="absolute top-0 left-0 w-[400px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(94,23,235,0.03) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 80, damping: 15 }}
        >
          <span className="text-sm font-mono text-cyan tracking-widest uppercase">
            Get in Touch
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mt-3">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-lg mx-auto text-sm">
            Have a project in mind or just want to chat? I&apos;d love to hear
            from you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* ═══ CONTACT FORM ═══ 3D-styled with floating labels */}
          <motion.form
            onSubmit={handleSubmit}
            className="glass rounded-2xl p-8 space-y-5 relative overflow-hidden"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 80, damping: 15 }}
            style={{ transformStyle: "preserve-3d", perspective: 800 }}
          >
            {/* Particle explosion overlay on success */}
            <AnimatePresence>
              {showParticles && <ParticleExplosion />}
            </AnimatePresence>

            {/* Name Field */}
            <div>
              <motion.label
                className="block text-xs font-mono text-white/30 mb-2 tracking-wider uppercase"
                animate={{
                  color:
                    focusedField === "name"
                      ? "#00d4ff"
                      : "rgba(255,255,255,0.3)",
                }}
              >
                Your Name
              </motion.label>
              <motion.input
                type="text"
                value={formState.name}
                onChange={(e) =>
                  setFormState({ ...formState, name: e.target.value })
                }
                onFocus={() => setFocusedField("name")}
                onBlur={() => setFocusedField(null)}
                className={inputClasses("name")}
                placeholder="Prem Padal"
                required
                whileFocus={{ scale: 1.01 }}
              />
            </div>

            {/* Email Field */}
            <div>
              <motion.label
                className="block text-xs font-mono text-white/30 mb-2 tracking-wider uppercase"
                animate={{
                  color:
                    focusedField === "email"
                      ? "#00d4ff"
                      : "rgba(255,255,255,0.3)",
                }}
              >
                Email Address
              </motion.label>
              <motion.input
                type="email"
                value={formState.email}
                onChange={(e) =>
                  setFormState({ ...formState, email: e.target.value })
                }
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
                className={inputClasses("email")}
                placeholder="your@email.com"
                required
                whileFocus={{ scale: 1.01 }}
              />
            </div>

            {/* Message Field */}
            <div>
              <motion.label
                className="block text-xs font-mono text-white/30 mb-2 tracking-wider uppercase"
                animate={{
                  color:
                    focusedField === "message"
                      ? "#00d4ff"
                      : "rgba(255,255,255,0.3)",
                }}
              >
                Message
              </motion.label>
              <motion.textarea
                value={formState.message}
                onChange={(e) =>
                  setFormState({ ...formState, message: e.target.value })
                }
                onFocus={() => setFocusedField("message")}
                onBlur={() => setFocusedField(null)}
                className={`${inputClasses("message")} min-h-[140px] resize-none`}
                placeholder="Tell me about your project or opportunity..."
                required
                whileFocus={{ scale: 1.01 }}
              />
            </div>

            {/* Submit Button — Particle explosion on success */}
            <motion.button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan to-purple text-white font-medium text-sm tracking-wide relative overflow-hidden disabled:opacity-70 flex items-center justify-center gap-2"
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 30px rgba(0,212,255,0.3)",
              }}
              whileTap={{ scale: 0.98 }}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-3">
                  <span className="spinner" />
                  Sending...
                </span>
              ) : submitted ? (
                <motion.span
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex items-center justify-center gap-2"
                >
                  <Sparkles size={16} />
                  Message Sent!
                </motion.span>
              ) : (
                <>
                  <Send size={16} />
                  Send Message
                </>
              )}
            </motion.button>
          </motion.form>

          {/* ═══ CONTACT INFO PANEL ═══ */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              type: "spring",
              stiffness: 80,
              damping: 15,
              delay: 0.2,
            }}
          >
            {/* Info Card */}
            <div className="glass rounded-2xl p-8">
              <h3 className="text-lg font-semibold mb-6">
                Let&apos;s build something{" "}
                <span className="gradient-text">amazing</span> together.
              </h3>

              <div className="space-y-5">
                {/* Location */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan/10 flex items-center justify-center">
                    <MapPin size={18} className="text-cyan" />
                  </div>
                  <div>
                    <p className="text-xs text-white/30 font-mono">Location</p>
                    <p className="text-sm text-white/70">
                      Bhubaneswar, Odisha, India
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-purple/10 flex items-center justify-center">
                    <Phone size={18} className="text-purple" />
                  </div>
                  <div>
                    <p className="text-xs text-white/30 font-mono">Phone</p>
                    <p className="text-sm text-white/70">+91 7735225088</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan/10 flex items-center justify-center">
                    <Mail size={18} className="text-cyan" />
                  </div>
                  <div>
                    <p className="text-xs text-white/30 font-mono">Email</p>
                    <p className="text-sm text-white/70">
                      padalprem0@gmail.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links — 3D hover rotation */}
            <div>
              <h4 className="text-xs font-mono text-white/30 mb-4 tracking-wider uppercase">
                Find me on
              </h4>
              <div className="flex gap-3">
                {socials.map((social, i) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl glass flex items-center justify-center text-white/50 hover:text-white transition-colors duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1, type: "spring" }}
                    whileHover={{
                      y: -5,
                      scale: 1.1,
                      rotateY: 15,
                      color: social.color,
                      boxShadow: `0 0 20px ${social.color}33`,
                    }}
                    whileTap={{ scale: 0.95 }}
                    title={social.name}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability Badge */}
            <motion.div
              className="glass rounded-2xl p-6 border-l-2 border-green-400/30"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-sm font-medium text-green-400/80">
                  Currently Available
                </span>
              </div>
              <p className="text-xs text-white/40 leading-relaxed">
                I&apos;m actively looking for internship opportunities and
                collaborate on exciting projects. Feel free to reach out!
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
