"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Download, Mail } from "lucide-react";
import { aboutContent, aboutStats, siteConfig } from "@/data/config";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/Button";

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // Parallax for the profile image
  const yImg = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <SectionWrapper id="about" className="bg-bg-primary pt-32">
      <div className="mb-16 flex items-center gap-4">
        <h2 className="font-heading text-4xl font-bold md:text-5xl lg:text-6xl text-white">
          {aboutContent.heading}
        </h2>
        <div className="h-px flex-1 bg-gradient-to-r from-accent to-transparent opacity-50" />
      </div>

      <div className="grid gap-16 lg:grid-cols-12" ref={sectionRef}>
        
        {/* Left Column - Image */}
        <div className="lg:col-span-5 flex justify-center lg:justify-start">
          <motion.div 
            style={{ y: yImg }}
            className="relative h-80 w-80 md:h-96 md:w-96 rounded-full p-2 group"
          >
            {/* Glowing animated border */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-accent via-highlight to-accent-secondary opacity-30 animate-spin-slow group-hover:opacity-60 transition-opacity duration-500 blur-md" />
            <div className="absolute inset-1 rounded-full bg-bg-secondary" />
            
            {/* Image container */}
            <div className="relative h-full w-full overflow-hidden rounded-full border border-white/10 glass-card">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50 z-10" />
              <Image
                src={siteConfig.profileImage}
                alt={`${siteConfig.name} — ${siteConfig.title}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 320px, 384px"
                priority
              />
            </div>
            
            {/* Status Badge */}
            <div className="absolute bottom-4 right-4 z-20 rounded-full border border-white/10 bg-black/60 px-4 py-2 backdrop-blur-md glass-card flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75"></span>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success"></span>
              </span>
              <span className="text-xs font-medium text-white">{aboutContent.status}</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column - Content */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <div className="space-y-6 text-text-secondary md:text-lg leading-relaxed">
            {aboutContent.paragraphs.map((p, idx) => (
              <motion.p 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                {p}
              </motion.p>
            ))}
          </div>

          {/* Stats Grid */}
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {aboutStats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 + 0.3 }}
                className="glass-card flex flex-col justify-center rounded-2xl p-4 border-white/5 hover:border-accent/30 transition-colors"
                data-cursor="hover"
              >
                <span className="font-heading text-3xl font-bold text-white mb-1">
                  {stat.value}{stat.suffix}
                </span>
                <span className="text-xs font-medium uppercase tracking-wider text-text-muted">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 flex flex-wrap gap-4"
          >
            <Button variant="primary" leftIcon={<Download size={18} />} asChild>
              <a href={siteConfig.resume} target="_blank" rel="noopener noreferrer">
                Download Resume
              </a>
            </Button>
            <Button variant="outline" leftIcon={<Mail size={18} />} onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
              Let&apos;s Connect
            </Button>
          </motion.div>
        </div>
        
      </div>
    </SectionWrapper>
  );
}
