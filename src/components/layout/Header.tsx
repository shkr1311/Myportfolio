"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems } from "@/data/config";
import { cn } from "@/utils/cn";
import { NAV_CONFIG } from "@/constants";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Add glass background after scrolling down
      setIsScrolled(currentScrollY > NAV_CONFIG.scrollThreshold);
      
      // Hide on scroll down, show on scroll up (if scrolled past threshold)
      if (currentScrollY > lastScrollY && currentScrollY > NAV_CONFIG.hideThreshold * 2) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
      
      lastScrollY = currentScrollY;

      // Update active section based on scroll position
      const sections = navItems.map((item) => item.href.substring(1));
      let current = "";
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            current = section;
            break;
          }
        }
      }
      
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 z-100 transition-all duration-500 ease-out",
          isScrolled ? "py-4" : "py-6",
          isHidden && !isMobileMenuOpen ? "-translate-y-full" : "translate-y-0"
        )}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: isHidden && !isMobileMenuOpen ? -100 : 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-4 md:px-8">
          <div 
            className={cn(
              "flex items-center justify-between rounded-full transition-all duration-500",
              isScrolled 
                ? "glass-card px-6 py-3 shadow-lg border-white/10" 
                : "px-2 py-2 bg-transparent border-transparent"
            )}
          >
            {/* Logo */}
            <Link 
              href="/" 
              className="group relative flex h-10 w-10 items-center justify-center rounded-full glass-card hover:border-accent/50 transition-colors z-50"
              aria-label="Home"
              onClick={() => window.scrollTo(0, 0)}
            >
              <span className="font-heading font-bold text-sm tracking-widest text-text-primary group-hover:text-accent transition-colors">
                KS
              </span>
              <span className="absolute inset-0 rounded-full shadow-[0_0_15px_rgba(0,229,255,0)] group-hover:shadow-[0_0_15px_rgba(0,229,255,0.4)] transition-shadow duration-300" />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1 lg:gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="relative px-4 py-2 text-sm font-medium transition-colors"
                  data-cursor="hover"
                >
                  <span className={cn(
                    "relative z-10",
                    activeSection === item.href.substring(1) 
                      ? "text-accent" 
                      : "text-text-secondary hover:text-text-primary"
                  )}>
                    {item.label}
                  </span>
                  
                  {activeSection === item.href.substring(1) && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 z-0 rounded-full bg-white/5"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
              
              <Link 
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium text-text-primary backdrop-blur-md transition-all hover:border-accent/50 hover:bg-accent/10 hover:text-accent"
                data-cursor="hover"
              >
                Resume
              </Link>
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              className="relative z-50 flex h-10 w-10 items-center justify-center rounded-full glass-card text-text-primary md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={20} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ opacity: 0, rotate: 90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={20} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-bg-primary/90 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="flex flex-col items-center gap-6">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.1, duration: 0.3 }}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "text-2xl font-heading font-medium transition-colors",
                      activeSection === item.href.substring(1)
                        ? "text-accent"
                        : "text-text-secondary hover:text-text-primary"
                    )}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: navItems.length * 0.1, duration: 0.3 }}
                className="mt-4"
              >
                <Link
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-accent/30 bg-accent/10 px-8 py-3 text-lg font-medium text-accent backdrop-blur-md transition-all hover:bg-accent/20"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  View Resume
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
