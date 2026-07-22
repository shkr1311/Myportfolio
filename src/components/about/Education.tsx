"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { education } from "@/data/supporting";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

export function Education() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Grow the timeline line based on scroll
  const scaleY = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

  return (
    <SectionWrapper id="education" className="bg-bg-secondary">
      <div className="mb-16 flex items-center gap-4">
        <h2 className="font-heading text-4xl font-bold md:text-5xl text-white">Education</h2>
        <div className="h-px flex-1 bg-gradient-to-r from-accent to-transparent opacity-50" />
      </div>

      <div ref={containerRef} className="relative mx-auto max-w-4xl">
        {/* Vertical Timeline Line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 overflow-hidden">
          <motion.div 
            className="w-full h-full bg-gradient-to-b from-accent via-highlight to-transparent origin-top"
            style={{ scaleY }}
          />
        </div>

        <div className="space-y-12 md:space-y-24">
          {education.map((edu, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div key={edu.id} className="relative flex flex-col md:flex-row items-start group">
                
                {/* Timeline Node */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full border-4 border-bg-secondary bg-bg-card z-10 transition-colors duration-500 group-hover:border-accent group-hover:shadow-[0_0_15px_rgba(0,229,255,0.5)]">
                  <GraduationCap size={20} className="text-text-muted group-hover:text-accent transition-colors" />
                </div>

                {/* Content Card */}
                <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className={`w-full pl-20 md:w-1/2 md:px-12 ${isEven ? 'md:text-right md:pr-12 md:pl-0' : 'md:ml-auto md:pl-12 md:pr-0'}`}
                >
                  <div className="glass-card p-6 rounded-2xl border-white/5 hover:border-white/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl" data-cursor="hover">
                    <div className={`flex flex-wrap gap-2 text-xs font-mono text-accent mb-3 ${isEven ? 'md:justify-end' : 'md:justify-start'}`}>
                      <span className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-md">
                        <Calendar size={12} />
                        {edu.startYear} - {edu.endYear}
                      </span>
                    </div>
                    
                    <h3 className="font-heading text-xl font-bold text-white mb-1">{edu.degree}</h3>
                    <p className="text-accent-secondary font-medium mb-3">{edu.field}</p>
                    
                    <div className={`flex flex-col gap-2 mb-4 text-sm text-text-muted ${isEven ? 'md:items-end' : 'md:items-start'}`}>
                      <span className="flex items-center gap-1.5"><MapPin size={14}/> {edu.institution}</span>
                      {edu.gpa && <span className="text-white bg-white/10 px-2 py-0.5 rounded font-mono">{edu.gpa}</span>}
                    </div>

                    {edu.highlights.length > 0 && (
                      <ul className={`text-sm text-text-secondary space-y-2 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                        {edu.highlights.map((highlight, i) => (
                          <li key={i} className="flex items-start gap-2">
                            {!isEven && <span className="text-accent mt-1 text-[10px]">▶</span>}
                            <span>{highlight}</span>
                            {isEven && <span className="text-accent mt-1 text-[10px]">◀</span>}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
                
              </div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
