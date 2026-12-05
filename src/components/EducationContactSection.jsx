import { Award, GraduationCap, Mail } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, PROFILE } from '../data/resumeData';

export default function EducationContactSection({ onOpenContact }) {
  return (
    <section id="education" className="relative py-20 px-4 sm:px-6 pb-28">
      <div className="mx-auto max-w-6xl space-y-12">
        <div>
          <div className="reveal-section mb-10">
            <p className="font-mono text-xs tracking-[0.22em] text-amber-400 uppercase mb-2">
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
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-500/10 border border-amber-400/30 text-amber-300">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] text-amber-400 uppercase tracking-wider">
                        {edu.status}
                      </span>
                      <h3 className="font-display text-xl font-bold text-white mt-0.5">
                        {edu.degree}
                      </h3>
                      <p className="text-sm text-stone-300 mt-1">{edu.institution}</p>
                      <p className="font-mono text-xs text-teal-300 mt-1.5">
                        {edu.detail}
                      </p>
                    </div>
                  </div>
                  <div className="font-mono text-xs text-stone-400 sm:text-right shrink-0">
                    {edu.period}
                  </div>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <div className="lg:col-span-4 reveal-card glass-panel rounded-3xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <Award className="h-5 w-5 text-rose-400" />
                  <h3 className="font-display text-lg font-semibold text-white">
                    Certifications
                  </h3>
                </div>
                <div className="space-y-3">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.name}
                      className="rounded-2xl bg-black/45 border border-white/10 p-4 flex items-center justify-between"
                    >
                      <div>
                        <p className="font-display text-base font-semibold text-white">
                          {cert.name}
                        </p>
                        <p className="text-xs text-stone-400">{cert.issuer}</p>
                      </div>
                      <span className="font-mono text-xs font-bold text-rose-300 bg-rose-500/15 border border-rose-400/30 px-2.5 py-1 rounded-lg">
                        {cert.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="font-mono text-[11px] text-stone-500 mt-6">
                // Verified foundational programming credentials
              </p>
            </div>
          </div>
        </div>

        {/* Sleek CTA Banner that opens Contact Pop-up */}
        <div className="reveal-card glass-panel rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden no-print">
          <div className="pointer-events-none absolute -right-20 -bottom-20 h-60 w-60 rounded-full bg-amber-500/15 blur-[90px]" />
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs tracking-[0.22em] text-amber-400 uppercase">
              06 // Ready to Collaborate
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Interested in working together?
            </h3>
            <p className="text-sm text-stone-300">
              {PROFILE.availability} — open a quick contact card to copy my email, phone, or reach out on GitHub &amp; LinkedIn.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 via-rose-400 to-teal-400 px-6 py-3.5 text-sm font-semibold text-stone-950 shadow-[0_0_28px_rgba(251,191,36,0.3)] hover:brightness-110 transition-all cursor-pointer shrink-0"
          >
            <Mail className="h-4 w-4" />
            <span>Open Contact Pop-up</span>
          </button>
        </div>
      </div>
    </section>
  );
}
