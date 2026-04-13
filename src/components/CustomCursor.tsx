/* ═══════════════════════════════════════════════════════════════════
   CUSTOM CURSOR — Desktop-only spring-physics cursor
   Features:
   - Follows mouse with spring physics (stiffness: 500, damping: 28)
   - Expands when hovering over interactive elements (a, button)
   - Color changes from cyan to purple on expansion
   - Hidden on touch devices
   - Respects prefers-reduced-motion
   ═══════════════════════════════════════════════════════════════════ */

"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  /* Spring-physics position values for smooth trailing effect */
  const cursorX = useSpring(0, { stiffness: 500, damping: 28 });
  const cursorY = useSpring(0, { stiffness: 500, damping: 28 });

  useEffect(() => {
    /* Skip on touch devices */
    const isTouchDevice =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    /* Skip if user prefers reduced motion */
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - (isHovering ? 20 : 6));
      cursorY.set(e.clientY - (isHovering ? 20 : 6));
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.dataset.cursor === "pointer"
      ) {
        setIsHovering(true);
      }
    };

    const handleMouseOut = () => {
      setIsHovering(false);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mouseout", handleMouseOut);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mouseout", handleMouseOut);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [cursorX, cursorY, isHovering, isVisible]);

  return (
    <motion.div
      className={`custom-cursor ${isHovering ? "expanded" : ""}`}
      style={{
        x: cursorX,
        y: cursorY,
        opacity: isVisible ? 1 : 0,
      }}
    />
  );
}
