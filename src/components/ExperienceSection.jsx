import { Briefcase, CheckCircle2, MapPin, Timer } from 'lucide-react';
import { EXPERIENCE } from '../data/resumeData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-20 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="reveal-section mb-12">
          <p className="font-mono text-xs tracking-[0.18em] text-[var(--accent-primary)] uppercase mb-2">
            Work History
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
            Professional Experience
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-10 border-l-2 border-[var(--border-strong)] space-y-8">
          {EXPERIENCE.map((exp) => (
            <div key={exp.id} className="reveal-card relative">
              <span className="absolute -left-[33px] sm:-left-[49px] top-6 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--accent-primary)] ring-4 ring-[var(--bg-base)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-contrast)]" />
              </span>

              <div className="themed-card themed-card-hover rounded-3xl p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 mb-5">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-primary)] mb-1.5">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{exp.company}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--surface-inset)] border border-[var(--border-subtle)] px-3 py-1.5 text-[var(--text-secondary)]">
                      <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                      {exp.mode}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-strong)] px-3 py-1.5 text-[var(--accent-primary)] font-medium">
                      <Timer className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                      {exp.duration}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[var(--accent-primary)] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-[var(--accent-soft)] border border-[var(--border-strong)] px-3 py-1 font-mono text-xs text-[var(--accent-primary)]"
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
