import { Award, GraduationCap, Mail } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, PROFILE } from '../data/resumeData';

export default function EducationContactSection({ onOpenContact }) {
  return (
    <section id="education" className="relative py-20 px-4 sm:px-6 pb-28">
      <div className="mx-auto max-w-6xl space-y-12">
        <div>
          <div className="reveal-section mb-10">
            <p className="font-mono text-xs tracking-[0.18em] text-[var(--accent-primary)] uppercase mb-2">
              Academic &amp; Verified Credentials
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
              Education &amp; Certifications
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-5">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="reveal-card themed-card themed-card-hover rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-strong)] text-[var(--accent-primary)]">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] font-medium text-[var(--accent-primary)] uppercase tracking-wider">
                        {edu.status}
                      </span>
                      <h3 className="font-display text-xl font-bold text-[var(--text-primary)] mt-0.5">
                        {edu.degree}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)] mt-1">
                        {edu.institution}
                      </p>
                      <p className="font-mono text-xs text-[var(--accent-primary)] font-medium mt-1.5">
                        {edu.detail}
                      </p>
                    </div>
                  </div>
                  <div className="font-mono text-xs text-[var(--text-muted)] sm:text-right shrink-0">
                    {edu.period}
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4 reveal-card themed-card rounded-3xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <Award className="h-5 w-5 text-[var(--accent-primary)]" />
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    Certifications
                  </h3>
                </div>
                <div className="space-y-3">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.name}
                      className="rounded-2xl bg-[var(--surface-inset)] border border-[var(--border-subtle)] p-4 flex items-center justify-between"
                    >
                      <div>
                        <p className="font-display text-base font-bold text-[var(--text-primary)]">
                          {cert.name}
                        </p>
                        <p className="text-xs text-[var(--text-muted)]">{cert.issuer}</p>
                      </div>
                      <span className="font-mono text-xs font-bold text-[var(--accent-primary)] bg-[var(--surface-subtle)] border border-[var(--border-strong)] px-2.5 py-1 rounded-lg">
                        {cert.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="font-mono text-[11px] text-[var(--text-muted)] mt-6">
                // Verified foundational programming credentials
              </p>
            </div>
          </div>
        </div>

        {/* Sleek CTA Banner that opens Contact Pop-up */}
        <div
          style={{ boxShadow: 'var(--accent-glow)' }}
          className="reveal-card rounded-3xl bg-[var(--accent-primary)] text-[var(--accent-contrast)] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 no-print"
        >
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs tracking-[0.18em] opacity-85 uppercase">
              Let&apos;s Connect
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold">
              Interested in working together?
            </h3>
            <p className="text-sm opacity-90">
              {PROFILE.availability} — open the contact pop-up to copy my email, phone, or connect on GitHub &amp; LinkedIn.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center gap-2 rounded-2xl bg-[var(--accent-contrast)] px-6 py-3.5 text-sm font-semibold text-[var(--accent-primary)] hover:opacity-90 cursor-pointer shrink-0 shadow-sm"
          >
            <Mail className="h-4 w-4" />
            <span>Open Contact Pop-up</span>
          </button>
        </div>
      </div>
    </section>
  );
}
