"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ExternalLink, ArrowRight, LayoutTemplate } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { projects, categoryMeta } from "@/data/projects";
import { type Project } from "@/types";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { GlassCard } from "@/components/ui/GlassCard";
import { ProjectModal } from "./ProjectModal";
import { cn } from "@/utils/cn";

export function ProjectGrid() {
  const [filter, setFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Filter and search logic
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesFilter = filter === "all" || project.category === filter;
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        project.title.toLowerCase().includes(searchLower) ||
        project.description.toLowerCase().includes(searchLower) ||
        project.techStack.some(t => t.toLowerCase().includes(searchLower)) ||
        project.category.toLowerCase().includes(searchLower);
      
      return matchesFilter && matchesSearch;
    });
  }, [filter, searchQuery]);

  const featuredProjects = filteredProjects.filter(p => p.featured);
  const standardProjects = filteredProjects.filter(p => !p.featured);

  return (
    <>
      <SectionWrapper id="projects" className="bg-bg-primary min-h-screen">
        {/* Header Section */}
        <div className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl font-bold md:text-5xl lg:text-6xl text-white mb-6"
          >
            Projects & Case Studies
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-text-secondary max-w-3xl mx-auto text-lg md:text-xl"
          >
            Building Data-Driven Solutions for Real Business Problems
          </motion.p>
        </div>

        {/* Search & Filter Bar */}
        <div className="mb-16 flex flex-col items-center justify-between gap-6 md:flex-row glass-card p-4 rounded-2xl sticky top-24 z-30">
          
          {/* Categories Pill Navigation */}
          <div className="flex flex-wrap justify-center md:justify-start gap-2">
            <button
              onClick={() => setFilter("all")}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-medium transition-all duration-300",
                filter === "all" 
                  ? "bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.3)]" 
                  : "bg-white/5 text-text-muted hover:bg-white/10 hover:text-white"
              )}
            >
              All
            </button>
            {categoryMeta.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={cn(
                  "rounded-full px-5 py-2 text-sm font-medium transition-all duration-300",
                  filter === cat.id 
                    ? "bg-white/20 text-white shadow-[0_0_15px_rgba(255,255,255,0.1)] border border-white/20" 
                    : "bg-transparent text-text-muted hover:bg-white/10 hover:text-white border border-transparent"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-64 lg:w-80 group">
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-text-muted group-focus-within:text-accent transition-colors">
              <Search size={18} />
            </div>
            <input
              type="text"
              placeholder="Search projects, tech..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-white/10 bg-black/50 py-2.5 pl-11 pr-4 text-sm text-white placeholder-white/30 outline-none transition-all focus:border-accent/50 focus:bg-white/5 focus:ring-1 focus:ring-accent/50"
            />
          </div>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-32 text-center"
          >
            <div className="mb-6 rounded-full bg-white/5 p-6 text-text-muted">
              <Search size={48} />
            </div>
            <h3 className="font-heading text-2xl font-bold text-white mb-2">No projects found.</h3>
            <p className="text-text-secondary">Try adjusting your search or category filter.</p>
            <button 
              onClick={() => { setFilter("all"); setSearchQuery(""); }}
              className="mt-6 text-accent hover:underline underline-offset-4"
            >
              Clear all filters
            </button>
          </motion.div>
        )}

        {/* FEATURED PROJECTS (Cinematic layout) */}
        {featuredProjects.length > 0 && (
          <div className="mb-24 space-y-32">
            {featuredProjects.map((project, idx) => {
              const meta = categoryMeta.find(m => m.id === project.category);
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className={`flex flex-col gap-8 md:gap-16 items-center ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                >
                  {/* Image/Visual Side */}
                  <div 
                    className="w-full lg:w-3/5 group cursor-pointer relative"
                    onClick={() => setSelectedProject(project)}
                  >
                    <div className="relative aspect-[16/9] md:aspect-[21/9] lg:aspect-[16/10] w-full overflow-hidden rounded-2xl glass-card p-2 md:p-4 transition-transform duration-500 hover:scale-[1.02]">
                      <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 rounded-2xl pointer-events-none" />
                      
                      <div className="relative h-full w-full rounded-xl bg-bg-card border border-white/5 overflow-hidden flex items-center justify-center">
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent opacity-30" />
                        
                        {/* Placeholder graphic until real images are added */}
                        <div className="text-center p-8 z-10">
                          <LayoutTemplate size={48} className="mx-auto mb-4 text-white/20 group-hover:text-accent/50 transition-colors" />
                          <p className="font-mono text-sm text-text-muted group-hover:text-white transition-colors">{project.title} Preview</p>
                        </div>
                      </div>
                      
                      {/* Interactive Hover Overlay */}
                      <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/60 rounded-2xl backdrop-blur-sm">
                        <span className="flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-bold text-bg-primary shadow-[0_0_30px_rgba(0,229,255,0.4)] transform translate-y-4 group-hover:translate-y-0 transition-all">
                          View Case Study <ArrowRight size={18} />
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className="w-full lg:w-2/5 flex flex-col justify-center">
                    <span 
                      className="mb-4 inline-flex w-fit items-center rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-black shadow-sm"
                      style={{ backgroundColor: meta?.color || '#00E5FF' }}
                    >
                      {meta?.label}
                    </span>
                    
                    <h3 className="mb-4 font-heading text-3xl font-bold md:text-4xl text-white">
                      {project.title}
                    </h3>
                    
                    <p className="mb-8 text-text-secondary leading-relaxed md:text-lg">
                      {project.description}
                    </p>
                    
                    {/* Tech Badges */}
                    <div className="mb-8 flex flex-wrap gap-2">
                      {project.techStack.map(tech => (
                        <span key={tech} className="rounded-lg bg-white/5 border border-white/10 px-3 py-1.5 text-xs font-medium text-text-muted">
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    {/* Metrics Row */}
                    {project.metrics && project.metrics.length > 0 && (
                      <div className="mb-8 grid grid-cols-2 gap-4">
                        {project.metrics.slice(0, 2).map((metric, i) => (
                          <div key={i}>
                            <p className="text-[10px] font-mono uppercase tracking-wider text-text-muted">{metric.label}</p>
                            <p className={`text-xl font-bold ${metric.trend === 'up' ? 'text-success' : 'text-white'}`}>
                              {metric.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-4 mt-auto">
                      <button 
                        onClick={() => setSelectedProject(project)}
                        className="flex items-center gap-2 font-medium text-white hover:text-accent transition-colors group/btn"
                      >
                        Read Case Study 
                        <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform text-accent" />
                      </button>
                      
                      <div className="flex gap-3 ml-auto">
                        {project.github && (
                          <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full glass-card hover:bg-white/10 hover:text-white transition-colors" aria-label="GitHub">
                            <GithubIcon className="w-[18px] h-[18px]" />
                          </a>
                        )}
                        {project.liveDemo && (
                          <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full glass-card hover:border-accent/50 hover:text-accent transition-colors" aria-label="Live Demo">
                            <ExternalLink size={18} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* STANDARD PROJECTS (Grid layout) */}
        {standardProjects.length > 0 && (
          <div>
            <div className="mb-12 flex items-center gap-4">
              <h3 className="font-heading text-2xl font-bold md:text-3xl text-white">More Projects</h3>
              <div className="h-px flex-1 bg-white/10" />
            </div>

            <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {standardProjects.map((project, idx) => {
                  const meta = categoryMeta.find(m => m.id === project.category);
                  
                  return (
                    <motion.div
                      layout
                      key={project.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                    >
                      <GlassCard interactive className="h-full flex flex-col p-6 group hover:-translate-y-2">
                        <div className="mb-4 flex items-center justify-between">
                          <span 
                            className="inline-flex items-center rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-black opacity-80 group-hover:opacity-100 transition-opacity"
                            style={{ backgroundColor: meta?.color || '#00E5FF' }}
                          >
                            {meta?.label}
                          </span>
                          
                          <div className="flex gap-2">
                            {project.github && (
                              <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-white transition-colors" onClick={e => e.stopPropagation()}>
                                <GithubIcon className="w-[16px] h-[16px]" />
                              </a>
                            )}
                            {project.liveDemo && (
                              <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-accent transition-colors" onClick={e => e.stopPropagation()}>
                                <ExternalLink size={16} />
                              </a>
                            )}
                          </div>
                        </div>

                        <h4 className="mb-3 font-heading text-lg font-bold text-white group-hover:text-accent transition-colors line-clamp-2">
                          {project.title}
                        </h4>
                        
                        <p className="mb-6 text-sm text-text-secondary flex-grow line-clamp-3">
                          {project.description}
                        </p>
                        
                        <div className="mt-auto flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                          {project.techStack.slice(0, 3).map(tech => (
                            <span key={tech} className="rounded bg-white/5 px-2 py-1 text-[10px] font-medium text-text-muted">
                              {tech}
                            </span>
                          ))}
                          {project.techStack.length > 3 && (
                            <span className="rounded bg-transparent border border-white/10 px-2 py-1 text-[10px] font-medium text-text-muted">
                              +{project.techStack.length - 3}
                            </span>
                          )}
                        </div>
                      </GlassCard>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </SectionWrapper>

      {/* Case Study Modal */}
      <ProjectModal 
        project={selectedProject} 
        isOpen={selectedProject !== null} 
        onClose={() => setSelectedProject(null)} 
      />
    </>
  );
}
