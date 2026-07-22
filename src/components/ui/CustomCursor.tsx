"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useMousePosition } from "@/hooks/useMousePosition";
import { CURSOR_CONFIG } from "@/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function CustomCursor() {
  const { x, y } = useMousePosition();
  const prefersReducedMotion = useReducedMotion();
  
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(true); // Default to true to prevent flash on mobile

  useEffect(() => {
    // Check if device supports touch
    const checkTouch = () => {
      setIsTouch("ontouchstart" in window || navigator.maxTouchPoints > 0);
    };
    checkTouch();
    
    if (isTouch) return;

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);
    
    // Initial visibility on first move
    const handleFirstMove = () => {
      setIsVisible(true);
      document.removeEventListener("mousemove", handleFirstMove);
    };
    document.addEventListener("mousemove", handleFirstMove);

    return () => {
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isTouch]);

  useEffect(() => {
    if (isTouch) return;

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Elements that trigger hover state
      if (
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest("[data-cursor='hover']") ||
        target.classList.contains("interactive")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    document.addEventListener("mouseover", handleMouseOver);
    return () => document.removeEventListener("mouseover", handleMouseOver);
  }, [isTouch]);

  // Don't render on touch devices or reduced motion
  if (isTouch || prefersReducedMotion) return null;

  const ringSize = isHovering ? CURSOR_CONFIG.ringSizeHover : CURSOR_CONFIG.ringSize;
  const dotSize = CURSOR_CONFIG.dotSize;
  
  // Spring config for smooth interpolation
  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };

  return (
    <>
      <motion.div
        id="cursor-dot"
        className="fixed top-0 left-0 rounded-full mix-blend-screen pointer-events-none z-[9999]"
        style={{
          width: dotSize,
          height: dotSize,
          backgroundColor: CURSOR_CONFIG.color,
        }}
        animate={{
          x: x - dotSize / 2,
          y: y - dotSize / 2,
          scale: isClicking ? 0.8 : isHovering ? 0 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{
          type: "spring",
          ...springConfig,
          stiffness: 800, // Dot is faster than ring
          damping: 20
        }}
      />
      <motion.div
        id="cursor-ring"
        className="fixed top-0 left-0 rounded-full border pointer-events-none z-[9999]"
        style={{
          width: ringSize,
          height: ringSize,
          borderColor: isHovering ? "rgba(0, 229, 255, 0.4)" : "rgba(255, 255, 255, 0.2)",
          backgroundColor: isHovering ? "rgba(0, 229, 255, 0.05)" : "transparent",
        }}
        animate={{
          x: x - ringSize / 2,
          y: y - ringSize / 2,
          scale: isClicking ? 0.9 : 1,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{
          type: "spring",
          ...springConfig,
        }}
      />
    </>
  );
}
