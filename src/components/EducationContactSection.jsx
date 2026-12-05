import { useState } from 'react';
import {
  Award,
  Check,
  Copy,
  ExternalLink,
  GraduationCap,
  Mail,
  Phone,
  Terminal,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { CERTIFICATIONS, EDUCATION, PROFILE } from '../data/resumeData';

export default function EducationContactSection({ onOpenTerminal }) {
  const [copiedField, setCopiedField] = useState(null);

  const copyValue = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <>
      {/* Education & Certifications */}
      <section id="education" className="relative py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="reveal-section mb-12">
            <p className="font-mono text-xs tracking-[0.22em] text-cyan-400 uppercase mb-2">
              05 // Academic &amp; Verified Credentials
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Education &amp; Certifications
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Education Cards */}
            <div className="lg:col-span-8 space-y-5">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="reveal-card glass-panel glass-panel-hover rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-300">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] text-cyan-400 uppercase tracking-wider">
                        {edu.status}
                      </span>
                      <h3 className="font-display text-xl font-bold text-white mt-0.5">
                        {edu.degree}
                      </h3>
                      <p className="text-sm text-slate-300 mt-1">{edu.institution}</p>
                      <p className="font-mono text-xs text-emerald-300 mt-1.5">
                        {edu.detail}
                      </p>
                    </div>
                  </div>
                  <div className="font-mono text-xs text-slate-400 sm:text-right shrink-0">
                    {edu.period}
                  </div>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="lg:col-span-4 reveal-card glass-panel rounded-3xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <Award className="h-5 w-5 text-violet-400" />
                  <h3 className="font-display text-lg font-semibold text-white">
                    Certifications
                  </h3>
                </div>
                <div className="space-y-3">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.name}
                      className="rounded-2xl bg-slate-950/70 border border-white/10 p-4 flex items-center justify-between"
                    >
                      <div>
                        <p className="font-display text-base font-semibold text-white">
                          {cert.name}
                        </p>
                        <p className="text-xs text-slate-400">{cert.issuer}</p>
                      </div>
                      <span className="font-mono text-xs font-bold text-violet-300 bg-violet-500/15 border border-violet-400/30 px-2.5 py-1 rounded-lg">
                        {cert.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="font-mono text-[11px] text-slate-500 mt-6">
                // Verified foundational programming credentials
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Hub */}
      <section id="contact" className="relative py-20 px-4 sm:px-6 pb-28">
        <div className="mx-auto max-w-6xl">
          <div className="reveal-card glass-panel rounded-3xl p-8 sm:p-12 relative overflow-hidden">
            <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-cyan-500/15 blur-[100px]" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <p className="font-mono text-xs tracking-[0.22em] text-cyan-400 uppercase">
                  06 // Establish Connection
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                  Let&apos;s Build Intelligent Systems Together
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Open to AI &amp; Analytics, Machine Learning, and LLM/RAG engineering opportunities — including the{' '}
                  <span className="text-cyan-300 font-medium">
                    Cognizant GenC Next / GenC
                  </span>{' '}
                  program.
                </p>
                <button
                  type="button"
                  onClick={onOpenTerminal}
                  className="no-print inline-flex items-center gap-2 rounded-xl bg-cyan-500/15 border border-cyan-400/40 px-4 py-2.5 text-xs font-mono text-cyan-200 hover:bg-cyan-500/25 transition-colors cursor-pointer"
                >
                  <Terminal className="h-4 w-4" />
                  <span>Open Interactive AI Resume Terminal</span>
                </button>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Email */}
                <button
                  type="button"
                  onClick={() => copyValue('email', PROFILE.contact.email)}
                  className="text-left rounded-2xl bg-slate-950/75 border border-white/10 hover:border-cyan-400/45 p-4 transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between text-cyan-400 mb-2">
                    <Mail className="h-4 w-4" />
                    {copiedField === 'email' ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-slate-500 group-hover:text-cyan-300" />
                    )}
                  </div>
                  <p className="font-mono text-[10px] uppercase text-slate-400">
                    Email (Click to copy)
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-white truncate mt-0.5">
                    {PROFILE.contact.email}
                  </p>
                </button>

                {/* Phone */}
                <button
                  type="button"
                  onClick={() => copyValue('phone', PROFILE.contact.phone)}
                  className="text-left rounded-2xl bg-slate-950/75 border border-white/10 hover:border-cyan-400/45 p-4 transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between text-cyan-400 mb-2">
                    <Phone className="h-4 w-4" />
                    {copiedField === 'phone' ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-slate-500 group-hover:text-cyan-300" />
                    )}
                  </div>
                  <p className="font-mono text-[10px] uppercase text-slate-400">
                    Phone (Click to copy)
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-white mt-0.5">
                    {PROFILE.contact.phone}
                  </p>
                </button>

                {/* GitHub */}
                <a
                  href={PROFILE.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl bg-slate-950/75 border border-white/10 hover:border-cyan-400/45 p-4 transition-all group"
                >
                  <div className="flex items-center justify-between text-violet-400 mb-2">
                    <GithubIcon className="h-4 w-4" />
                    <ExternalLink className="h-3.5 w-3.5 text-slate-500 group-hover:text-cyan-300" />
                  </div>
                  <p className="font-mono text-[10px] uppercase text-slate-400">GitHub</p>
                  <p className="text-xs sm:text-sm font-medium text-white truncate mt-0.5">
                    {PROFILE.contact.githubLabel}
                  </p>
                </a>

                {/* LinkedIn */}
                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl bg-slate-950/75 border border-white/10 hover:border-cyan-400/45 p-4 transition-all group"
                >
                  <div className="flex items-center justify-between text-sky-400 mb-2">
                    <LinkedinIcon className="h-4 w-4" />
                    <ExternalLink className="h-3.5 w-3.5 text-slate-500 group-hover:text-cyan-300" />
                  </div>
                  <p className="font-mono text-[10px] uppercase text-slate-400">LinkedIn</p>
                  <p className="text-xs sm:text-sm font-medium text-white truncate mt-0.5">
                    {PROFILE.contact.linkedinLabel}
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
