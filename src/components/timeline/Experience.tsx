"use client";

import { motion } from "framer-motion";
import { experiences } from "@/data/supporting";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { GlassCard } from "@/components/ui/GlassCard";
import { Briefcase, Award, ExternalLink } from "lucide-react";

export function Experience() {
  return (
    <SectionWrapper id="experience" className="bg-bg-secondary">
      <div className="mb-16 flex items-center gap-4">
        <h2 className="font-heading text-4xl font-bold md:text-5xl text-white">Experience & Training</h2>
        <div className="h-px flex-1 bg-gradient-to-r from-accent to-transparent opacity-50" />
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {experiences.map((exp, idx) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
          >
            <GlassCard interactive className="h-full flex flex-col group">
              <div className="mb-6 flex justify-between items-start">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10 group-hover:ring-accent/50 transition-colors">
                  {exp.type === "virtual-experience" ? (
                    <ExternalLink size={20} className="text-highlight" />
                  ) : exp.type === "industrial-training" ? (
                    <Briefcase size={20} className="text-accent" />
                  ) : (
                    <Award size={20} className="text-accent-secondary" />
                  )}
                </div>
                {exp.duration && (
                  <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs font-mono font-medium text-text-muted backdrop-blur-sm">
                    {exp.duration}
                  </span>
                )}
              </div>
              
              <h3 className="font-heading text-xl font-bold text-white mb-2 group-hover:text-accent transition-colors">{exp.role}</h3>
              <p className="text-sm font-medium text-text-secondary mb-4">{exp.organization}</p>
              
              <p className="text-sm text-text-muted leading-relaxed mb-6 flex-grow">
                {exp.description}
              </p>
              
              <div className="mt-auto pt-6 border-t border-white/5">
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span 
                      key={skill} 
                      className="inline-flex items-center rounded-md bg-white/5 px-2 py-1 text-[11px] font-medium text-text-secondary ring-1 ring-inset ring-white/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
