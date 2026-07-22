"use client";

import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { NeuralNetwork } from "./NeuralNetwork";
import { useEffect, useState, Suspense } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { THREE_CONFIG, BREAKPOINTS } from "@/constants";

export function HeroScene() {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(true); // Default to mobile for safety
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Check mobile
    const checkMobile = () => setIsMobile(window.innerWidth < BREAKPOINTS.md);
    checkMobile();
    window.addEventListener("resize", checkMobile);

    // Pause rendering when tab is inactive to save battery
    const handleVisibilityChange = () => setIsVisible(!document.hidden);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("resize", checkMobile);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  if (prefersReducedMotion) {
    return (
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-bg-primary via-bg-secondary to-bg-primary opacity-50" />
    );
  }

  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-80 mix-blend-screen">
      <Canvas
        camera={{ position: [0, 0, THREE_CONFIG.cameraPosition.z], fov: 60 }}
        dpr={[1, 2]} // Support retina displays but cap at 2x for perf
        frameloop={isVisible ? "always" : "demand"} // Pause when hidden
        gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <fog attach="fog" args={[THREE_CONFIG.backgroundColor, THREE_CONFIG.fogNear, THREE_CONFIG.fogFar]} />
          <ambientLight intensity={0.5} />
          <NeuralNetwork isMobile={isMobile} />
          {/* Environment maps for realistic reflections if we add 3D objects later */}
          <Environment preset="night" />
        </Suspense>
      </Canvas>
      
      {/* Vignette overlay for cinematic depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_#05070A_100%)] z-10 pointer-events-none" />
    </div>
  );
}
