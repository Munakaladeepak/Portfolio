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

const RAG_STEPS = [
  { label: 'Query', sub: 'User Prompt', icon: Terminal },
  { label: 'Embed', sub: 'Vector Space', icon: Sparkles },
  { label: 'ChromaDB', sub: 'Top-K Retrieval', icon: Database },
  { label: 'Gemini / LLM', sub: 'Grounded Answer', icon: Workflow },
];

function Interactive3DCube() {
  const faces = [
    { transform: 'rotateY(0deg) translateZ(18px)', label: 'AI' },
    { transform: 'rotateY(90deg) translateZ(18px)', label: 'ML' },
    { transform: 'rotateY(180deg) translateZ(18px)', label: 'RAG' },
    { transform: 'rotateY(-90deg) translateZ(18px)', label: 'LLM' },
    { transform: 'rotateX(90deg) translateZ(18px)', label: 'PY' },
    { transform: 'rotateX(-90deg) translateZ(18px)', label: '3D' },
  ];

  return (
    <div className="scene-3d w-10 h-10 flex items-center justify-center" title="Interactive 3D Core (Hover to pause)">
      <div className="cube-3d relative w-9 h-9">
        {faces.map((face) => (
          <div
            key={face.label}
            style={{ transform: face.transform }}
            className="absolute inset-0 flex items-center justify-center rounded-md border border-amber-400/60 bg-amber-500/15 font-mono text-[9px] font-bold text-amber-200 backdrop-blur-sm"
          >
            {face.label}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HeroSection({ onOpenContact, onOpenAllProjects }) {
  const [specIndex, setSpecIndex] = useState(0);
  const [activeRagStep, setActiveRagStep] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const specTimer = setInterval(() => {
      setSpecIndex((prev) => (prev + 1) % PROFILE.specialties.length);
    }, 2600);

    const ragTimer = setInterval(() => {
      setActiveRagStep((prev) => (prev + 1) % RAG_STEPS.length);
    }, 1500);

    return () => {
      clearInterval(specTimer);
      clearInterval(ragTimer);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section
      id="summary"
      className="relative pt-32 pb-20 sm:pt-36 sm:pb-24 px-4 sm:px-6 overflow-hidden"
    >
      {/* Ambient Radial Orbs */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-amber-500/15 blur-[130px] animate-pulse-glow" />
      <div className="pointer-events-none absolute top-32 right-1/6 h-80 w-80 rounded-full bg-rose-500/15 blur-[130px] animate-pulse-glow" />

      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Kinetic Identity */}
        <div className="lg:col-span-7 space-y-6">
          <div className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-amber-400/35 bg-amber-500/10 px-4 py-1.5 text-xs font-mono text-amber-300">
            <span className="h-2 w-2 rounded-full bg-teal-400 animate-ping" />
            <span>{PROFILE.availability}</span>
          </div>

          <div className="hero-stagger space-y-3">
            <p className="font-mono text-xs sm:text-sm tracking-[0.22em] text-stone-400 uppercase">
              AI &amp; Analytics · Machine Learning · LLM &amp; RAG
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06]">
              <span className="text-white">Munakala </span>
              <span className="neon-text">Deepak</span>
            </h1>
            <div className="flex items-center gap-2.5 font-mono text-sm sm:text-base text-amber-300/90 pt-1">
              <span className="text-rose-400">&gt;</span>
              <span>Specializing in</span>
              <span className="rounded-md bg-amber-400/10 border border-amber-400/35 px-2.5 py-0.5 text-amber-200 transition-all duration-300">
                {PROFILE.specialties[specIndex]}
              </span>
            </div>
          </div>

          <p className="hero-stagger text-sm sm:text-base leading-relaxed text-stone-300 max-w-2xl">
            {PROFILE.summary}
          </p>

          {/* Action Buttons */}
          <div className="hero-stagger flex flex-wrap items-center gap-3 pt-2 no-print">
            <button
              type="button"
              onClick={onOpenAllProjects}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-rose-400 to-teal-400 px-5 py-3 text-sm font-semibold text-stone-950 shadow-[0_0_28px_rgba(251,191,36,0.3)] hover:brightness-110 transition-all cursor-pointer"
            >
              <span>Explore All 6 Projects</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 rounded-xl glass-panel px-5 py-3 text-sm font-medium text-amber-200 hover:border-amber-400/55 transition-all cursor-pointer"
            >
              <Mail className="h-4 w-4 text-amber-400" />
              <span>Contact Me</span>
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-mono text-stone-300 hover:border-amber-400/40 hover:text-white transition-all cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-4 w-4 text-teal-400" />
                  <span className="text-teal-300">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-stone-400" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Social Links */}
          <div className="hero-stagger flex flex-wrap items-center gap-4 pt-1 text-xs font-mono text-stone-400">
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-amber-300 transition-colors"
            >
              <GithubIcon className="h-4 w-4" />
              <span>{PROFILE.contact.githubLabel}</span>
            </a>
            <span className="text-stone-600">/</span>
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-amber-300 transition-colors"
            >
              <LinkedinIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Right Column: Interactive 3D Tilt Holographic Telemetry HUD */}
        <div className="lg:col-span-5 hero-card">
          <Tilt3DCard className="glass-panel rounded-3xl p-6">
            {/* Subtle animated scan beam */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-amber-400/10 to-transparent scan-beam" />

            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-[11px] text-amber-400 uppercase tracking-widest">
                  Neural Telemetry HUD
                </p>
                <p className="font-display text-lg font-semibold text-white">
                  AI Engineer Profile
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Interactive3DCube />
                <span className="rounded-lg bg-teal-500/15 border border-teal-400/30 px-2.5 py-1 font-mono text-[11px] text-teal-300">
                  READY_2027
                </span>
              </div>
            </div>

            {/* 2x2 Metrics Grid */}
            <div className="grid grid-cols-2 gap-3 my-5">
              {PROFILE.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl bg-black/45 border border-white/8 p-3.5 hover:border-amber-400/35 transition-colors"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                    {m.label}
                  </p>
                  <p className="font-display text-2xl font-bold text-white mt-0.5">
                    {m.value}
                  </p>
                  <p className="text-[11px] text-amber-300/85 mt-0.5">{m.sub}</p>
                </div>
              ))}
            </div>

            {/* Live Simulated RAG Architecture Ticker */}
            <div className="rounded-2xl bg-black/55 border border-amber-500/20 p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[11px] text-stone-300">
                  LIVE_RAG_PIPELINE.SIM
                </span>
                <span className="font-mono text-[10px] text-teal-400">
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
                          ? 'bg-amber-500/15 border-amber-400/60 shadow-[0_0_15px_rgba(251,191,36,0.22)]'
                          : 'bg-stone-900/60 border-white/5 opacity-65'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 mx-auto mb-1 ${
                          isActive ? 'text-amber-300' : 'text-stone-400'
                        }`}
                      />
                      <p className="font-mono text-[10px] font-semibold text-white">
                        {step.label}
                      </p>
                      <p className="text-[9px] text-stone-400 truncate">{step.sub}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Tilt3DCard>
        </div>
      </div>
    </section>
  );
}
