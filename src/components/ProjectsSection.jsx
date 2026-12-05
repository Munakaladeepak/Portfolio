import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers, Sparkles, X } from 'lucide-react';
import { MOCK_PROJECTS, PROJECTS } from '../data/resumeData';
import Tilt3DCard from './Tilt3DCard';

export default function ProjectsSection({
  isFullPage = false,
  onOpenAllProjects,
  onBackHome,
}) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filterMode, setFilterMode] = useState('all');

  const allSixProjects = [...PROJECTS, ...MOCK_PROJECTS];
  const displayedProjects = isFullPage
    ? filterMode === 'live'
      ? PROJECTS
      : filterMode === 'mock'
        ? MOCK_PROJECTS
        : allSixProjects
    : PROJECTS;

  return (
    <section
      id="projects"
      className={`relative px-4 sm:px-6 ${isFullPage ? 'pt-32 pb-24 min-h-screen' : 'py-20'}`}
    >
      <div className="mx-auto max-w-6xl">
        <div className="reveal-section mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            {isFullPage && (
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex items-center gap-2 font-mono text-xs text-teal-300 hover:text-teal-200 mb-4 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Main Portfolio</span>
              </button>
            )}
            <p className="font-mono text-xs tracking-[0.22em] text-teal-400 uppercase mb-2">
              Engineered Systems {isFullPage ? '· 06 Total' : '· Featured 03'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              {isFullPage ? 'All AI & ML Projects Lab' : 'Featured AI & ML Projects'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 no-print">
            {isFullPage ? (
              <div className="flex items-center gap-2">
                {[
                  { id: 'all', label: 'All (6)' },
                  { id: 'live', label: 'Deployed (3)' },
                  { id: 'mock', label: 'Lab Holders (3)' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilterMode(tab.id)}
                    className={`px-3.5 py-1.5 rounded-xl font-mono text-xs border transition-all cursor-pointer ${
                      filterMode === tab.id
                        ? 'bg-teal-400/20 border-teal-400 text-teal-200'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenAllProjects}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-400/15 border border-teal-400/40 px-4 py-2 text-xs font-mono text-teal-200 hover:bg-teal-400/25 transition-all cursor-pointer"
              >
                <span>View All 6 Projects</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedProjects.map((project) => (
            <Tilt3DCard
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className={`reveal-card group glass-panel glass-panel-hover rounded-3xl p-6 flex flex-col justify-between cursor-pointer ${
                project.isMock ? 'border-dashed border-indigo-400/35' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`font-mono text-xs rounded-lg px-2.5 py-1 border ${
                      project.isMock
                        ? 'text-indigo-300 bg-indigo-500/10 border-indigo-400/30'
                        : 'text-teal-300 bg-teal-500/10 border-teal-400/30'
                    }`}
                  >
                    {project.code}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {project.category}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white group-hover:text-teal-300 transition-colors mb-3">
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
                      <Sparkles className="h-3.5 w-3.5 text-indigo-400 shrink-0 mt-0.5" />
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
                      className="rounded-md bg-slate-950/70 border border-white/10 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-teal-300 group-hover:text-teal-200">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="h-3.5 w-3.5" />
                    {project.isMock ? 'Preview Concept' : 'Inspect Architecture'}
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </Tilt3DCard>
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
            className="glass-panel rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-teal-400/35 shadow-[0_0_60px_rgba(45,212,191,0.16)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <span className="font-mono text-xs text-teal-300 uppercase tracking-widest">
                  {selectedProject.code} // {selectedProject.category}
                </span>
                <h3 className="font-display text-2xl font-bold text-white mt-1">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-xl p-2 bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-teal-400/40 transition-colors cursor-pointer"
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
                    className="rounded-2xl bg-slate-950/65 border border-teal-500/20 p-4"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs font-bold text-teal-400">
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
                  className="rounded-lg bg-teal-500/10 border border-teal-400/30 px-3 py-1 font-mono text-xs text-teal-200"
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
