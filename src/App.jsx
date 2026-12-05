import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import UnifiedBackground from './components/UnifiedBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import EducationContactSection from './components/EducationContactSection';
import ContactModal from './components/ContactModal';
import FloatingChatbot from './components/FloatingChatbot';
import WelcomeIntro from './components/WelcomeIntro';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CURRENT_YEAR = new Date().getFullYear();

export default function App() {
  const containerRef = useRef(null);
  const [currentPage, setCurrentPage] = useState('home');
  const [pendingSection, setPendingSection] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [devMode, setDevMode] = useState(() => {
    try {
      return localStorage.getItem('portfolio_dev_mode') === '1';
    } catch {
      return false;
    }
  });
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !sessionStorage.getItem('portfolio_intro_seen');
    } catch {
      return false;
    }
  });

  // Apply data-theme on root html element for seamless CSS variable transitions
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', devMode ? 'dev' : 'editorial');
    try {
      localStorage.setItem('portfolio_dev_mode', devMode ? '1' : '0');
    } catch {
      // Ignore storage errors
    }
  }, [devMode]);

  const handleIntroComplete = () => {
    try {
      sessionStorage.setItem('portfolio_intro_seen', '1');
    } catch {
      // Ignore storage errors
    }
    setShowIntro(false);
  };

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
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const pct = total > 0 ? Math.min(100, Math.round((window.scrollY / total) * 100)) : 0;
      setScrollProgress(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentPage]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setContactOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // GSAP Entrance & ScrollTrigger Choreography
  useGSAP(
    () => {
      if (currentPage === 'home') {
        gsap.fromTo(
          '.hero-stagger',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
        );

        gsap.fromTo(
          '.hero-card',
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            delay: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
        );
      }

      gsap.utils.toArray('.reveal-section').forEach((section) => {
        gsap.fromTo(
          section,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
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
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            delay: (index % 3) * 0.06,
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
      className="theme-smooth relative min-h-screen text-[var(--text-primary)] overflow-x-hidden"
    >
      <UnifiedBackground devMode={devMode} />
      <Navbar
        currentPage={currentPage}
        onNavigatePage={handleNavigatePage}
        onOpenContact={() => setContactOpen(true)}
        scrollProgress={scrollProgress}
        devMode={devMode}
        onToggleDevMode={() => setDevMode((prev) => !prev)}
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
              devMode={devMode}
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

      <footer className="relative z-10 border-t border-[var(--border-subtle)] py-8 px-4 text-center font-mono text-xs text-[var(--text-muted)] no-print">
        <p>
          © {CURRENT_YEAR} Munakala Deepak · Built with React, Vite, Tailwind CSS &amp; GSAP
        </p>
      </footer>

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />

      <FloatingChatbot />

      {showIntro && <WelcomeIntro onComplete={handleIntroComplete} />}
    </div>
  );
}
