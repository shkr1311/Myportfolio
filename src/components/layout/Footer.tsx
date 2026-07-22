"use client";

import Link from "next/link";
import { siteConfig } from "@/data/config";
import { Code2 } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/5 bg-bg-primary pt-16 pb-8 z-20">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="grid gap-12 md:grid-cols-2">
          
          {/* Brand & Tech Stack */}
          <div>
            <Link href="/" className="inline-block font-heading text-xl font-bold tracking-tight text-white mb-4">
              {siteConfig.name}
            </Link>
            
            <div className="flex items-center gap-2 text-sm text-text-muted mb-6">
              <span className="flex items-center gap-1">
                Designed & Developed with <Code2 size={14} className="text-accent mx-1" /> using
              </span>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {["Next.js", "Three.js", "GSAP", "TypeScript", "Tailwind CSS"].map((tech) => (
                <span key={tech} className="rounded-md bg-white/5 px-2.5 py-1 text-xs font-medium text-text-secondary border border-white/5">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex md:justify-end">
            <div className="grid grid-cols-2 gap-x-12 gap-y-4">
              <div className="flex flex-col gap-3">
                <span className="text-xs font-heading font-bold uppercase tracking-wider text-white mb-1">Navigation</span>
                {["About", "Projects"].map((item) => (
                  <Link 
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="text-sm text-text-muted hover:text-accent transition-colors"
                  >
                    {item}
                  </Link>
                ))}
                <a href={siteConfig.resume} target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted hover:text-accent transition-colors">
                  Resume
                </a>
              </div>
              
              <div className="flex flex-col gap-3">
                <span className="text-xs font-heading font-bold uppercase tracking-wider text-white mb-1">Connect</span>
                <a href={siteConfig.github} target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted hover:text-white transition-colors">
                  GitHub
                </a>
                <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted hover:text-[#0A66C2] transition-colors">
                  LinkedIn
                </a>
                <a href={`mailto:${siteConfig.email}`} className="text-sm text-text-muted hover:text-accent transition-colors">
                  Email
                </a>
              </div>
            </div>
          </div>
          
        </div>

        {/* Divider & Copyright */}
        <div className="mt-16 flex flex-col md:flex-row items-center justify-between border-t border-white/5 pt-8 gap-4">
          <p className="text-sm text-text-muted">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
          
          <button 
            onClick={handleScrollToTop}
            className="text-sm text-text-muted hover:text-accent transition-colors flex items-center gap-1"
          >
            Back to Top
          </button>
        </div>
        
      </div>
    </footer>
  );
}
