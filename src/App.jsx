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
import ContactModal from './components/ContactModal';
import FloatingChatbot from './components/FloatingChatbot';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CURRENT_YEAR = new Date().getFullYear();

export default function App() {
  const containerRef = useRef(null);
  const [currentPage, setCurrentPage] = useState('home');
  const [pendingSection, setPendingSection] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);

  const handleNavigatePage = (page, sectionId = null) => {
    setCurrentPage(page);
    if (page === 'projects') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setPendingSection(null);
    } else if (sectionId) {
      setPendingSection(sectionId);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (currentPage === 'home' && pendingSection) {
      const timer = setTimeout(() => {
        const el = document.getElementById(pendingSection);
        el?.scrollIntoView({ behavior: 'smooth' });
        setPendingSection(null);
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [currentPage, pendingSection]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setContactOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // GSAP Entrance & ScrollTrigger Choreography (re-runs smoothly on page switch)
  useGSAP(
    () => {
      if (currentPage === 'home') {
        gsap.fromTo(
          '.hero-stagger',
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
        );

        gsap.fromTo(
          '.hero-card',
          { scale: 0.94, y: 28, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.85,
            delay: 0.15,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
        );
      }

      gsap.utils.toArray('.reveal-section').forEach((section) => {
        gsap.fromTo(
          section,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray('.reveal-card').forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: (index % 3) * 0.07,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              once: true,
            },
          },
        );
      });
    },
    { scope: containerRef, dependencies: [currentPage], revertOnUpdate: true },
  );

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen bg-[#09060d] cyber-grid text-stone-100 overflow-x-hidden"
    >
      <NeuralBackground />
      <Navbar
        currentPage={currentPage}
        onNavigatePage={handleNavigatePage}
        onOpenContact={() => setContactOpen(true)}
      />

      <main className="relative z-10">
        {currentPage === 'projects' ? (
          <ProjectsSection
            isFullPage
            onBackHome={() => handleNavigatePage('home', 'summary')}
          />
        ) : (
          <>
            <HeroSection
              onOpenContact={() => setContactOpen(true)}
              onOpenAllProjects={() => handleNavigatePage('projects')}
            />
            <SkillsSection />
            <ExperienceSection />
            <ProjectsSection
              isFullPage={false}
              onOpenAllProjects={() => handleNavigatePage('projects')}
            />
            <EducationContactSection onOpenContact={() => setContactOpen(true)} />
          </>
        )}
      </main>

      <footer className="relative z-10 border-t border-white/10 py-8 px-4 text-center font-mono text-xs text-stone-500 no-print">
        <p>
          © {CURRENT_YEAR} Munakala Deepak · Engineered with React, Vite, Tailwind CSS &amp; GSAP
        </p>
      </footer>

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />

      <FloatingChatbot />
    </div>
  );
}
