"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Register ScrollTrigger globally
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function AnimationProvider({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion();
  const lenisRef = useRef<any>(null);
  
  useEffect(() => {
    // Connect GSAP ticker to Lenis smooth scroll for synced animations
    if (!prefersReducedMotion && lenisRef.current) {
      gsap.ticker.add((time) => {
        lenisRef.current?.lenis?.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }
    
    // Global ScrollTrigger setup
    ScrollTrigger.config({
      ignoreMobileResize: true,
    });
    
    return () => {
      gsap.ticker.remove((time) => {
        lenisRef.current?.lenis?.raf(time * 1000);
      });
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      ref={lenisRef}
      root
      options={{
        lerp: 0.1,
        duration: 1.2,
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1,
      }}
    >
      {children}
    </ReactLenis>
  );
}
