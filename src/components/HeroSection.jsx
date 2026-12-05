import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Database,
  Mail,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react';
import { PROFILE } from '../data/resumeData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import Tilt3DCard from './Tilt3DCard';

const ENGINEERING_PILLARS = [
  {
    id: 'rag',
    label: 'LLM & RAG',
    title: 'Grounded Retrieval Systems',
    detail:
      'Design structured prompts, curate domain datasets, and wire LangChain + ChromaDB vector pipelines for accurate, low-hallucination outputs.',
    tools: ['LangChain', 'ChromaDB', 'Prompt Engineering'],
  },
  {
    id: 'backend',
    label: 'Python Backend',
    title: 'Scalable APIs & Data Flows',
    detail:
      'Build clean REST APIs and backend services with Python, FastAPI, PostgreSQL, MongoDB, Redis, and Docker for reliable AI application delivery.',
    tools: ['Python', 'FastAPI', 'PostgreSQL'],
  },
  {
    id: 'fullstack',
    label: 'Full-Stack AI',
    title: 'Interactive AI Interfaces',
    detail:
      'Ship responsive Next.js and React frontends integrated with Gemini API and real-time voice workflows like Vapi.',
    tools: ['Next.js', 'React.js', 'Gemini API'],
  },
];

const RAG_STEPS = [
  { label: 'Query', sub: 'User Prompt', icon: Terminal },
  { label: 'Embed', sub: 'Vector Space', icon: Sparkles },
  { label: 'ChromaDB', sub: 'Top-K Retrieval', icon: Database },
  { label: 'Gemini / LLM', sub: 'Grounded Answer', icon: Workflow },
];

function Interactive3DCube() {
  const faces = [
    { transform: 'rotateY(0deg) translateZ(18px)', label: 'AI' },
    { transform: 'rotateY(90deg) translateZ(18px)', label: 'PY' },
    { transform: 'rotateY(180deg) translateZ(18px)', label: 'RAG' },
    { transform: 'rotateY(-90deg) translateZ(18px)', label: 'LLM' },
    { transform: 'rotateX(90deg) translateZ(18px)', label: 'API' },
    { transform: 'rotateX(-90deg) translateZ(18px)', label: '3D' },
  ];

  return (
    <div
      className="scene-3d w-10 h-10 flex items-center justify-center"
      title="Interactive 3D Core (Hover to pause)"
    >
      <div className="cube-3d relative w-9 h-9">
        {faces.map((face) => (
          <div
            key={face.label}
            style={{ transform: face.transform }}
            className="absolute inset-0 flex items-center justify-center rounded-md border border-[var(--accent-primary)]/55 bg-[var(--accent-soft)] font-mono text-[9px] font-bold text-[var(--accent-primary)] backdrop-blur-sm"
          >
            {face.label}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HeroSection({ onOpenContact, onOpenAllProjects, devMode }) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [activePillar, setActivePillar] = useState('rag');
  const [activeRagStep, setActiveRagStep] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Digital Typewriter Effect
  useEffect(() => {
    const currentRole = PROFILE.specialties[roleIdx];
    let timeout;

    if (!isDeleting && typedText.length < currentRole.length) {
      timeout = setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      }, 65);
    } else if (!isDeleting && typedText.length === currentRole.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1500);
    } else if (isDeleting && typedText.length > 0) {
      timeout = setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      }, 36);
    } else if (isDeleting && typedText.length === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIdx((prev) => (prev + 1) % PROFILE.specialties.length);
      }, 220);
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, roleIdx]);

  useEffect(() => {
    const ragTimer = setInterval(() => {
      setActiveRagStep((prev) => (prev + 1) % RAG_STEPS.length);
    }, 1500);
    return () => clearInterval(ragTimer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const currentPillar =
    ENGINEERING_PILLARS.find((p) => p.id === activePillar) || ENGINEERING_PILLARS[0];

  return (
    <section
      id="summary"
      className="relative pt-32 pb-20 sm:pt-36 sm:pb-24 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-4 py-1.5 text-xs font-medium text-[var(--accent-primary)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)]" />
            <span>{PROFILE.availability}</span>
          </div>

          <div className="hero-stagger space-y-3">
            <p className="font-mono text-xs tracking-[0.18em] text-[var(--text-muted)] uppercase">
              AI Engineering · Python Backend · LLM &amp; RAG
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06] text-[var(--text-primary)]">
              Munakala <span className="text-[var(--accent-primary)]">Deepak</span>
            </h1>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm text-[var(--text-muted)] pt-1 min-h-[28px]">
              <span>&gt;</span>
              <span className="rounded-md bg-[var(--accent-soft)] border border-[var(--border-strong)] px-2.5 py-0.5 text-[var(--accent-primary)] font-medium inline-flex items-center">
                <span>{typedText}</span>
                <span className="ml-0.5 inline-block w-[2px] h-4 bg-[var(--accent-primary)] animate-pulse" />
              </span>
            </div>
          </div>

          <p className="hero-stagger text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-xl">
            {PROFILE.summary}
          </p>

          {/* Action Buttons */}
          <div className="hero-stagger flex flex-wrap items-center gap-3 pt-2 no-print">
            <button
              type="button"
              onClick={onOpenAllProjects}
              style={{ boxShadow: 'var(--accent-glow)' }}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] cursor-pointer"
            >
              <span>Explore All 6 Projects</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 rounded-xl themed-card px-5 py-3 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
            >
              <Mail className="h-4 w-4 text-[var(--accent-primary)]" />
              <span>Contact Me</span>
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-4 py-3 text-sm font-mono text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-4 w-4 text-[var(--accent-primary)]" />
                  <span className="text-[var(--accent-primary)]">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[var(--text-muted)]" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Social Links */}
          <div className="hero-stagger flex flex-wrap items-center gap-4 pt-1 text-xs font-mono text-[var(--text-muted)]">
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--accent-primary)]"
            >
              <GithubIcon className="h-4 w-4" />
              <span>{PROFILE.contact.githubLabel}</span>
            </a>
            <span className="text-[var(--border-strong)]">/</span>
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--accent-primary)]"
            >
              <LinkedinIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Right Column: Dual-Mode Dossier / Telemetry HUD */}
        <div className="lg:col-span-5 hero-card">
          <Tilt3DCard className="themed-card rounded-3xl p-6">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <div>
                <p className="font-mono text-[11px] text-[var(--accent-primary)] uppercase tracking-widest">
                  {devMode ? 'Neural Telemetry HUD' : 'Developer Dossier'}
                </p>
                <p className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {devMode ? 'AI Engineer Profile' : 'Engineering Snapshot'}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div
                  className={`transition-all duration-500 ${
                    devMode ? 'opacity-100 scale-100 w-10' : 'opacity-0 scale-75 w-0 overflow-hidden'
                  }`}
                >
                  <Interactive3DCube />
                </div>
                <span className="rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-strong)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent-primary)]">
                  {devMode ? 'READY_2027' : "B.Tech '27"}
                </span>
              </div>
            </div>

            {/* 2x2 Metrics Grid */}
            <div className="grid grid-cols-2 gap-3 my-5">
              {PROFILE.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl bg-[var(--surface-inset)] border border-[var(--border-subtle)] p-3.5 hover:border-[var(--border-strong)]"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {m.label}
                  </p>
                  <p className="font-display text-2xl font-bold text-[var(--text-primary)] mt-0.5">
                    {m.value}
                  </p>
                  <p className="text-[11px] text-[var(--accent-primary)] font-medium mt-0.5">
                    {m.sub}
                  </p>
                </div>
              ))}
            </div>

            {/* Smoothly Crossfading Lower Widget: Engineering Focus (Editorial) <-> Live RAG Pipeline (DevMode) */}
            <div className="relative rounded-2xl bg-[var(--surface-inset)] border border-[var(--border-subtle)] p-4 min-h-[158px]">
              {/* Editorial Mode: Core Methodology Switcher */}
              <div
                className={`space-y-3 transition-all duration-500 ${
                  devMode
                    ? 'opacity-0 pointer-events-none absolute inset-4'
                    : 'opacity-100 relative'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  {ENGINEERING_PILLARS.map((pillar) => (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActivePillar(pillar.id)}
                      className={`flex-1 rounded-lg py-1.5 px-2 font-mono text-[11px] font-medium cursor-pointer ${
                        activePillar === pillar.id
                          ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)] shadow-sm'
                          : 'bg-[var(--surface-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {pillar.label}
                    </button>
                  ))}
                </div>

                <div className="pt-1">
                  <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                    {currentPillar.title}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed mt-1">
                    {currentPillar.detail}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {currentPillar.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md bg-[var(--surface-subtle)] border border-[var(--border-strong)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-primary)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* DevMode: Live RAG Pipeline Simulator */}
              <div
                className={`transition-all duration-500 ${
                  devMode
                    ? 'opacity-100 relative'
                    : 'opacity-0 pointer-events-none absolute inset-4'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                    LIVE_RAG_PIPELINE.SIM
                  </span>
                  <span className="font-mono text-[10px] text-[var(--accent-secondary)]">
                    grounded=true
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {RAG_STEPS.map((step, idx) => {
                    const Icon = step.icon;
                    const isActive = idx === activeRagStep;
                    return (
                      <div
                        key={step.label}
                        className={`rounded-xl p-2 text-center border transition-all duration-300 ${
                          isActive
                            ? 'bg-[var(--accent-soft)] border-[var(--accent-primary)] shadow-[0_0_15px_rgba(45,212,191,0.2)]'
                            : 'bg-[var(--surface-subtle)] border-[var(--border-subtle)] opacity-65'
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 mx-auto mb-1 ${
                            isActive ? 'text-[var(--accent-primary)]' : 'text-[var(--text-muted)]'
                          }`}
                        />
                        <p className="font-mono text-[10px] font-semibold text-[var(--text-primary)]">
                          {step.label}
                        </p>
                        <p className="text-[9px] text-[var(--text-muted)] truncate">
                          {step.sub}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </div>
      </div>
    </section>
  );
}
