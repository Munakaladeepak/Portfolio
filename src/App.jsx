import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import NeuralBackground from './components/NeuralBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import EducationContactSection from './components/EducationContactSection';
import AITerminalModal from './components/AITerminalModal';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CURRENT_YEAR = new Date().getFullYear();

export default function App() {
  const containerRef = useRef(null);
  const [terminalOpen, setTerminalOpen] = useState(false);

  // Keyboard shortcut: Ctrl+K / Cmd+K to open AI Terminal, Escape to close
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setTerminalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // GSAP Entrance & ScrollTrigger Choreography
  useGSAP(
    () => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from('.hero-card', {
        scale: 0.94,
        y: 32,
        opacity: 0,
        duration: 0.9,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.utils.toArray('.reveal-section').forEach((section) => {
        gsap.from(section, {
          y: 26,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('.reveal-card').forEach((card, index) => {
        gsap.from(card, {
          y: 30,
          opacity: 0,
          duration: 0.65,
          delay: (index % 3) * 0.08,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            once: true,
          },
        });
      });
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen bg-[#05070e] cyber-grid text-slate-100 overflow-x-hidden"
    >
      <NeuralBackground />
      <Navbar onOpenTerminal={() => setTerminalOpen(true)} />

      <main className="relative z-10">
        <HeroSection onOpenTerminal={() => setTerminalOpen(true)} />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationContactSection onOpenTerminal={() => setTerminalOpen(true)} />
      </main>

      <footer className="relative z-10 border-t border-white/10 py-8 px-4 text-center font-mono text-xs text-slate-500 no-print">
        <p>
          © {CURRENT_YEAR} Munakala Deepak · Engineered with React, Vite, Tailwind CSS &amp; GSAP
        </p>
      </footer>

      <AITerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />
    </div>
  );
}
