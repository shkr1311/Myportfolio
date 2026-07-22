"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, ArrowRight, LayoutDashboard, Target, Lightbulb, Cog, BarChart, AlertTriangle, CheckCircle } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { type Project } from "@/types";
import { categoryMeta } from "@/data/projects";
import { Button } from "@/components/ui/Button";

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", handleEscape);
      return () => window.removeEventListener("keydown", handleEscape);
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen, onClose]);

  if (!project) return null;

  const meta = categoryMeta.find((m) => m.id === project.category);
  const cs = project.caseStudy;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-bg-primary/95 p-4 backdrop-blur-xl sm:p-6"
        >
          <motion.div
            ref={modalRef}
            initial={{ y: 50, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative flex h-full w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-bg-secondary shadow-2xl"
          >
            {/* Header / Close Button */}
            <div className="absolute top-4 right-4 z-50 flex items-center gap-4">
              <button
                onClick={onClose}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-white/20 hover:text-accent"
                aria-label="Close modal"
              >
                <X size={24} />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth">
              
              {/* Hero Section */}
              <div className="relative flex min-h-[40vh] md:min-h-[50vh] flex-col justify-end p-8 md:p-16">
                <div className="absolute inset-0 z-0">
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-secondary via-bg-secondary/80 to-transparent z-10" />
                  <div className="absolute inset-0 bg-gradient-to-r from-bg-secondary to-transparent z-10" />
                  {/* Decorative background instead of real image for now */}
                  <div className="h-full w-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/20 via-bg-secondary to-bg-secondary opacity-60" />
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')] z-0 opacity-50" />
                </div>
                
                <div className="relative z-20 max-w-4xl">
                  <span 
                    className="mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-black shadow-lg"
                    style={{ backgroundColor: meta?.color || '#00E5FF' }}
                  >
                    {meta?.label}
                  </span>
                  <h2 className="mb-4 font-heading text-4xl font-bold md:text-6xl text-white leading-tight">
                    {project.title}
                  </h2>
                  <p className="mb-8 max-w-2xl text-lg text-text-secondary md:text-xl">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4">
                    {project.liveDemo && (
                      <Button variant="primary" asChild>
                        <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                          Live Demo <ExternalLink size={16} className="ml-2" />
                        </a>
                      </Button>
                    )}
                    {project.github && (
                      <Button variant="glass" asChild>
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          View Code <GithubIcon className="w-4 h-4 ml-2" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              {/* Main Case Study Content */}
              <div className="p-8 md:p-16">
                
                {/* Tech Stack & Metrics Row */}
                <div className="mb-16 grid gap-8 border-b border-white/10 pb-16 lg:grid-cols-3">
                  <div className="lg:col-span-2">
                    <h3 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-text-muted flex items-center gap-2">
                      <Cog size={16} className="text-accent" /> Technologies Used
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="rounded-lg bg-white/5 px-4 py-2 text-sm font-medium text-text-secondary border border-white/10 hover:border-accent/50 transition-colors cursor-default">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {project.metrics && project.metrics.length > 0 && (
                    <div>
                      <h3 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-text-muted flex items-center gap-2">
                        <BarChart size={16} className="text-accent" /> Key Metrics
                      </h3>
                      <div className="space-y-4">
                        {project.metrics.map((metric, i) => (
                          <div key={i} className="flex items-center justify-between border-b border-white/5 pb-2">
                            <span className="text-text-secondary">{metric.label}</span>
                            <span className={`font-mono text-lg font-bold ${metric.trend === 'up' ? 'text-success' : 'text-white'}`}>
                              {metric.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Case Study Details */}
                {cs ? (
                  <div className="grid gap-16 lg:grid-cols-12">
                    {/* Left Column (Main Narrative) */}
                    <div className="space-y-16 lg:col-span-8">
                      <section>
                        <h3 className="mb-6 font-heading text-2xl font-bold text-white flex items-center gap-3">
                          <LayoutDashboard className="text-accent" /> Project Overview
                        </h3>
                        <p className="text-lg leading-relaxed text-text-secondary">{cs.overview}</p>
                      </section>

                      <div className="grid gap-8 sm:grid-cols-2">
                        <section className="rounded-2xl bg-white/5 p-8 border border-white/10">
                          <h3 className="mb-4 font-heading text-xl font-bold text-white flex items-center gap-2">
                            <AlertTriangle className="text-warning" size={20} /> The Problem
                          </h3>
                          <p className="text-text-secondary leading-relaxed">{cs.problem}</p>
                        </section>
                        
                        <section className="rounded-2xl bg-white/5 p-8 border border-white/10">
                          <h3 className="mb-4 font-heading text-xl font-bold text-white flex items-center gap-2">
                            <Lightbulb className="text-accent" size={20} /> The Solution
                          </h3>
                          <p className="text-text-secondary leading-relaxed">{cs.solution}</p>
                        </section>
                      </div>
                      
                      <section>
                        <h3 className="mb-6 font-heading text-2xl font-bold text-white flex items-center gap-3">
                          <Target className="text-accent" /> Challenges & Outcome
                        </h3>
                        <div className="space-y-6 text-lg text-text-secondary leading-relaxed">
                          <p><strong className="text-white">Challenge:</strong> {cs.challenges}</p>
                          <div className="rounded-xl border-l-4 border-success bg-success/10 p-6">
                            <p className="text-white"><strong className="text-success">Business Impact:</strong> {cs.outcome}</p>
                          </div>
                        </div>
                      </section>
                    </div>

                    {/* Right Column (Sidebar Details) */}
                    <div className="space-y-12 lg:col-span-4">
                      <div className="sticky top-8">
                        <section className="mb-12">
                          <h3 className="mb-6 font-heading text-lg font-bold text-white">Workflow</h3>
                          <div className="space-y-6">
                            {cs.workflow.map((step, i) => (
                              <div key={i} className="relative flex items-start gap-4">
                                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-sm font-bold text-accent ring-1 ring-accent/30">
                                  {i + 1}
                                </div>
                                <p className="pt-1 text-text-secondary font-medium">{step}</p>
                                {i !== cs.workflow.length - 1 && (
                                  <div className="absolute left-4 top-8 bottom-[-24px] w-px bg-white/10" />
                                )}
                              </div>
                            ))}
                          </div>
                        </section>

                        <section>
                          <h3 className="mb-6 font-heading text-lg font-bold text-white">Key Features</h3>
                          <ul className="space-y-4">
                            {cs.keyFeatures.map((feature, i) => (
                              <li key={i} className="flex items-start gap-3">
                                <CheckCircle className="mt-1 shrink-0 text-success" size={16} />
                                <span className="text-text-secondary">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </section>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-20 text-center">
                    <p className="text-lg text-text-muted">Detailed case study coming soon.</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
