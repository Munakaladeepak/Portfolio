import { useState } from 'react';
import { ArrowUpRight, Layers, Sparkles, X } from 'lucide-react';
import { PROJECTS } from '../data/resumeData';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="relative py-20 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="reveal-section mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-cyan-400 uppercase mb-2">
              04 // Engineered Systems
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Featured AI &amp; ML Projects
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-mono text-slate-400">
            Click any system to inspect its pipeline architecture
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="reveal-card group glass-panel glass-panel-hover rounded-3xl p-6 flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-xs text-cyan-300 bg-cyan-500/10 border border-cyan-400/30 rounded-lg px-2.5 py-1">
                    {project.code}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {project.category}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-3">
                  {project.title}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed mb-5">
                  {project.summary}
                </p>

                <ul className="space-y-2 mb-6">
                  {project.bullets.map((b) => (
                    <li
                      key={b}
                      className="text-xs text-slate-400 leading-relaxed flex items-start gap-2"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-violet-400 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-950/75 border border-white/10 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-cyan-300 group-hover:text-cyan-200">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5" />
                    Inspect Architecture
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Architecture Deep-Dive Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 no-print"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-panel rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-cyan-400/35 shadow-[0_0_60px_rgba(34,211,238,0.18)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest">
                  {selectedProject.code} // {selectedProject.category}
                </span>
                <h3 className="font-display text-2xl font-bold text-white mt-1">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-xl p-2 bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/40 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              {selectedProject.summary}
            </p>

            <div className="mb-6">
              <p className="font-mono text-xs text-slate-400 uppercase tracking-wider mb-3">
                System Pipeline Architecture
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedProject.pipeline.map((node) => (
                  <div
                    key={node.step}
                    className="rounded-2xl bg-slate-950/75 border border-cyan-500/20 p-4"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs font-bold text-cyan-400">
                        {node.step}
                      </span>
                      <span className="font-display text-sm font-semibold text-white">
                        {node.name}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {node.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
              {selectedProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg bg-cyan-500/10 border border-cyan-400/30 px-3 py-1 font-mono text-xs text-cyan-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
