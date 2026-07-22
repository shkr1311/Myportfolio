"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, BarChart3, Brain, Database, Wrench, Search, TrendingUp, Briefcase, type LucideProps } from "lucide-react";
import { techStack, coreSkills } from "@/data/supporting";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { cn } from "@/utils/cn";
import { GlassCard } from "@/components/ui/GlassCard";
import { type ComponentType } from "react";

const skillIconMap: Record<string, ComponentType<LucideProps>> = {
  Code2,
  BarChart3,
  Brain,
  Database,
  Wrench,
  Search,
  TrendingUp,
  Briefcase,
};

export function Skills() {
  const [activeCategory, setActiveCategory] = useState(techStack[0].category);

  return (
    <SectionWrapper id="skills" className="bg-bg-primary">
      <div className="mb-16 flex items-center gap-4">
        <h2 className="font-heading text-4xl font-bold md:text-5xl text-white">Technology Stack</h2>
        <div className="h-px flex-1 bg-gradient-to-r from-accent to-transparent opacity-50" />
      </div>

      {/* Tech Stack Categories Tabs */}
      <div className="mb-12 flex flex-wrap gap-2 md:gap-4">
        {techStack.map((group) => {
          const isActive = activeCategory === group.category;
          const IconComponent = skillIconMap[group.icon] || Code2;
          return (
            <button
              key={group.category}
              onClick={() => setActiveCategory(group.category)}
              className={cn(
                "flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300",
                isActive
                  ? "bg-white/10 text-white shadow-[0_0_15px_rgba(255,255,255,0.1)] border border-white/20"
                  : "bg-transparent text-text-muted hover:bg-white/5 hover:text-white border border-transparent"
              )}
              data-cursor="hover"
            >
              <IconComponent size={16} className={isActive ? "text-accent" : ""} />
              {group.category}
            </button>
          );
        })}
      </div>

      {/* Tech Badges Grid */}
      <div className="min-h-[160px] mb-24">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap gap-4"
        >
          {techStack
            .find((g) => g.category === activeCategory)
            ?.items.map((tech, idx) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(0,229,255,0.2)]"
                data-cursor="hover"
              >
                <span className="font-heading font-medium text-white group-hover:text-accent transition-colors">
                  {tech}
                </span>
                {/* Floating particle effect on hover */}
                <span className="absolute inset-0 -z-10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity bg-[radial-gradient(ellipse_at_center,_rgba(0,229,255,0.15)_0%,_transparent_70%)] blur-md" />
              </motion.div>
            ))}
        </motion.div>
      </div>

      {/* Core Skills Cards */}
      <div className="mb-16 flex items-center gap-4">
        <h2 className="font-heading text-3xl font-bold md:text-4xl text-white">Core Competencies</h2>
        <div className="h-px w-24 bg-gradient-to-r from-accent to-transparent opacity-50" />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {coreSkills.map((skill, idx) => {
          const IconComponent = skillIconMap[skill.icon] || Code2;
          return (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <GlassCard interactive className="h-full group">
                <div className="mb-6 inline-flex rounded-xl bg-white/5 p-3 text-accent ring-1 ring-white/10 group-hover:scale-110 group-hover:bg-accent/10 transition-all duration-300">
                  <IconComponent size={24} />
                </div>
                <h3 className="mb-4 font-heading text-xl font-bold text-white">{skill.title}</h3>
                <ul className="space-y-2">
                  {skill.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-text-secondary">
                      <span className="h-1 w-1 rounded-full bg-accent/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
