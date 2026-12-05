import { Briefcase, CheckCircle2, MapPin, Timer } from 'lucide-react';
import { EXPERIENCE } from '../data/resumeData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-20 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="reveal-section mb-12">
          <p className="font-mono text-xs tracking-[0.22em] text-cyan-400 uppercase mb-2">
            03 // Field Deployment
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Professional Experience
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-10 border-l border-cyan-500/30 space-y-8">
          {EXPERIENCE.map((exp) => (
            <div key={exp.id} className="reveal-card relative">
              {/* Glowing Timeline Node */}
              <span className="absolute -left-[31px] sm:-left-[47px] top-6 flex h-4 w-4 items-center justify-center rounded-full bg-cyan-400 shadow-[0_0_16px_#22d3ee]">
                <span className="h-2 w-2 rounded-full bg-slate-950" />
              </span>

              <div className="glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5 mb-5">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-300 mb-1.5">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{exp.company}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/5 border border-white/10 px-3 py-1.5 text-slate-300">
                      <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                      {exp.mode}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-violet-500/15 border border-violet-400/30 px-3 py-1.5 text-violet-200">
                      <Timer className="h-3.5 w-3.5 text-violet-300" />
                      {exp.duration}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-cyan-500/10 border border-cyan-400/25 px-3 py-1 font-mono text-xs text-cyan-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
