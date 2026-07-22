import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/about/About";
import { Education } from "@/components/about/Education";
import { Skills } from "@/components/skills/Skills";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { Experience } from "@/components/timeline/Experience";
import { Achievements } from "@/components/achievements/Achievements";
import { Contact } from "@/components/contact/Contact";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Part 3: Cinematic Intro */}
      <Hero />
      
      {/* Part 4: Story & Capabilities */}
      <About />
      <Skills />
      
      {/* Experience & Education */}
      <Experience />
      <Education />
      
      {/* Portfolio & Highlights */}
      <ProjectGrid />
      <Achievements />
      
      {/* Conversion */}
      <Contact />
    </div>
  );
}
