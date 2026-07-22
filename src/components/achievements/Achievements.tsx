"use client";

import { motion } from "framer-motion";
import { certificates, achievements } from "@/data/supporting";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { GlassCard } from "@/components/ui/GlassCard";
import { Award, Trophy, BookOpen, Code, Shield, GraduationCap, ExternalLink, type LucideProps } from "lucide-react";
import { type ComponentType } from "react";

const iconMap: Record<string, ComponentType<LucideProps>> = {
  Award,
  Trophy,
  BookOpen,
  Code,
  Shield,
  GraduationCap,
};

export function Achievements() {
  return (
    <SectionWrapper id="achievements" className="bg-bg-primary overflow-hidden">
      {/* Certifications Wall */}
      <div className="mb-16 flex items-center gap-4">
        <h2 className="font-heading text-4xl font-bold md:text-5xl text-white">Certifications</h2>
        <div className="h-px flex-1 bg-gradient-to-r from-accent to-transparent opacity-50" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mb-32">
        {certificates.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <GlassCard interactive className="h-full flex flex-col p-5 group hover:-translate-y-2">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-mono text-text-muted">{cert.date}</span>
                <Award size={18} className="text-accent opacity-50 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="font-heading text-lg font-bold text-white mb-2 leading-tight">{cert.title}</h3>
              <p className="text-sm text-accent-secondary mb-4 font-medium">{cert.issuer}</p>
              
              {cert.credentialUrl && (
                <a 
                  href={cert.credentialUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-accent transition-colors"
                >
                  View Credential <ExternalLink size={12} />
                </a>
              )}
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Achievements Showcase */}
      <div className="mb-16 flex items-center gap-4">
        <h2 className="font-heading text-4xl font-bold md:text-5xl text-white">Key Achievements</h2>
        <div className="h-px w-32 bg-gradient-to-r from-accent to-transparent opacity-50" />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {achievements.map((achievement, idx) => {
          const IconComponent = iconMap[achievement.icon] || Award;
          // Highlight the hackathon winner with a golden theme
          const isGolden = achievement.category === "competition";
          
          return (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
            >
              <div className={`relative h-full rounded-2xl p-[1px] overflow-hidden ${isGolden ? 'bg-gradient-to-br from-warning/80 via-warning/20 to-transparent' : 'bg-white/10'}`}>
                {/* Glow effect for golden card */}
                {isGolden && (
                  <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-warning/30 blur-[50px] rounded-full z-0" />
                )}
                
                <div className={`h-full rounded-2xl bg-bg-card p-6 md:p-8 relative z-10 ${isGolden ? 'bg-opacity-95' : ''}`}>
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 ${isGolden ? 'text-warning' : 'text-accent'}`}>
                      <IconComponent size={24} />
                    </div>
                    <span className="inline-block rounded-full bg-white/5 px-3 py-1 text-xs font-mono text-text-muted">
                      {achievement.date}
                    </span>
                  </div>
                  
                  <h3 className={`font-heading text-xl md:text-2xl font-bold mb-3 ${isGolden ? 'text-transparent bg-clip-text bg-gradient-to-r from-warning to-yellow-200' : 'text-white'}`}>
                    {achievement.title}
                  </h3>
                  
                  <p className="text-text-secondary leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
