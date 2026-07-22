"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/utils/cn";
import gsap from "gsap";

interface SectionWrapperProps {
  id: string;
  className?: string;
  children: React.ReactNode;
  containerClass?: string;
}

export function SectionWrapper({ id, className, children, containerClass }: SectionWrapperProps) {
  const sectionRef = useRef<HTMLElement>(null);



  return (
    <section 
      id={id} 
      ref={sectionRef}
      className={cn("relative py-24 md:py-32 overflow-hidden", className)}
    >
      <div className={cn("container mx-auto px-4 md:px-8 max-w-7xl relative z-10", containerClass)}>
        {children}
      </div>
    </section>
  );
}
