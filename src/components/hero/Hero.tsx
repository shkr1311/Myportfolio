"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ArrowDown, Download, Briefcase } from "lucide-react";
import { siteConfig, heroStats, professionalTitles, floatingCards } from "@/data/config";
import { HeroScene } from "@/components/three/HeroScene";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { LoadingScreen } from "./LoadingScreen";

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  // Parallax effects
  const { scrollY } = useScroll();
  const yText = useTransform(scrollY, [0, 1000], [0, -150]);
  const yCards = useTransform(scrollY, [0, 1000], [0, -300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  useEffect(() => {
    if (!isLoaded) return;
    
    // Typewriter effect for professional titles
    const titleInterval = setInterval(() => {
      setCurrentTitleIndex((prev) => (prev + 1) % professionalTitles.length);
    }, 4000);

    // Initial cinematic reveal animation
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      
      tl.to(".hero-element", {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.2, // Wait for loading screen to fully fade
      });

      tl.to(".floating-card", {
        opacity: 1,
        scale: 1,
        duration: 1,
        stagger: 0.1,
        ease: "back.out(1.2)",
      }, "-=0.8");
    }, containerRef);

    return () => {
      clearInterval(titleInterval);
      ctx.revert();
    };
  }, [isLoaded]);

  return (
    <>
      {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)} />}

      <section 
        id="hero"
        ref={containerRef}
        className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden pt-20"
      >
        {/* Three.js Background */}
        {isLoaded && <HeroScene />}

        {/* Floating Dashboard Cards (Parallax Layer) */}
        <motion.div 
          className="pointer-events-none absolute inset-0 z-0 hidden md:block"
          style={{ y: yCards, opacity }}
        >
          {floatingCards.map((card) => (
            <div
              key={card.id}
              className="floating-card absolute opacity-0 scale-90"
              style={{
                left: `calc(50% + ${card.position.x}vw)`,
                top: `calc(50% + ${card.position.y}vh)`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <GlassCard className="p-4 backdrop-blur-md bg-white/5 border-white/10 shadow-2xl min-w-[180px]">
                <p className="text-xs text-text-muted mb-1 font-mono uppercase tracking-wider">{card.title}</p>
                
                {card.type === "kpi" && (
                  <div className="flex items-end gap-2">
                    <span className="text-xl font-heading font-bold text-white">{card.value}</span>
                    <span className={`text-xs font-medium mb-1 ${card.trend === "up" ? "text-success" : "text-error"}`}>
                      {card.trend === "up" ? "▲" : "▼"} {card.change}
                    </span>
                  </div>
                )}
                
                {card.type === "metric" && (
                  <div>
                    <span className="text-2xl font-bold text-accent">{card.value}</span>
                    <p className="text-xs text-text-muted mt-1">{card.change}</p>
                  </div>
                )}

                {card.type === "chart" && (
                  <div className="text-accent/80 text-2xl tracking-tighter mt-2">{card.value}</div>
                )}

                {card.type === "code" && (
                  <pre className="text-[10px] text-accent/90 mt-2 font-mono leading-relaxed">
                    {card.code}
                  </pre>
                )}
              </GlassCard>
            </div>
          ))}
        </motion.div>

        {/* Main Content */}
        <motion.div 
          ref={textRef}
          className="container relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center px-4"
          style={{ y: yText, opacity }}
        >
          {/* Availability Badge */}
          <div className="hero-element translate-y-8 opacity-0 mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success"></span>
            </span>
            <span className="text-text-secondary">{siteConfig.availability}</span>
          </div>

          <p className="hero-element translate-y-8 opacity-0 mb-4 font-mono text-accent tracking-widest text-sm md:text-base uppercase">
            Hello, I&apos;m
          </p>

          <h1 className="hero-element translate-y-8 opacity-0 mb-6 font-heading text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl text-white [text-shadow:0_0_40px_rgba(0,229,255,0.2)]">
            {siteConfig.name}
          </h1>

          {/* Typewriter Title */}
          <div className="hero-element translate-y-8 opacity-0 mb-8 h-12 overflow-hidden">
            <motion.div
              key={currentTitleIndex}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ duration: 0.5, ease: "circOut" }}
              className="text-2xl md:text-3xl lg:text-4xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-accent to-highlight"
            >
              {professionalTitles[currentTitleIndex]}
            </motion.div>
          </div>

          <p className="hero-element translate-y-8 opacity-0 mb-12 max-w-2xl text-base md:text-lg text-text-secondary leading-relaxed mx-auto">
            {siteConfig.description}
          </p>

          {/* CTA Buttons */}
          <div className="hero-element translate-y-8 opacity-0 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <Button 
              variant="primary" 
              size="lg" 
              className="w-full sm:w-auto"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              leftIcon={<Briefcase size={18} />}
            >
              Explore My Work
            </Button>
            
            <Button 
              variant="glass" 
              size="lg" 
              className="w-full sm:w-auto"
              asChild
              leftIcon={<Download size={18} />}
            >
              <a href={siteConfig.resume} target="_blank" rel="noopener noreferrer">
                Download Resume
              </a>
            </Button>
          </div>

          {/* Stats Counters */}
          <div className="hero-element translate-y-8 opacity-0 mt-16 grid grid-cols-3 gap-4 md:gap-12 border-t border-white/10 pt-8">
            {heroStats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center">
                <span className="font-heading text-3xl md:text-4xl font-bold text-white">
                  {stat.value}{stat.suffix}
                </span>
                <span className="mt-1 text-xs md:text-sm font-medium uppercase tracking-wider text-text-muted">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          className="hero-element translate-y-8 opacity-0 absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted cursor-pointer z-10"
          style={{ opacity }}
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
          data-cursor="hover"
        >
          <span className="text-[10px] uppercase tracking-widest font-mono">Scroll</span>
          <ArrowDown size={16} className="text-accent" />
        </motion.div>
      </section>
    </>
  );
}
